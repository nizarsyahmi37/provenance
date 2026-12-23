import { test } from 'node:test';
import assert from 'node:assert/strict';
import { badgeSvg } from '../src/badge.ts';
import type { Attestation } from '../src/chain.ts';
import { isMultiArchManifest } from '../src/docker.ts';
import { dockerRunArgs, producerMeta, recipeFromMeta } from '../src/sep58.ts';
import { summarize } from '../src/status.ts';
import { decodeMetaStream, encodeMetaStream, readContractMeta, wasmWithMeta } from '../src/wasm-meta.ts';

const IMG = `docker.io/stellar/stellar-cli@sha256:${'a'.repeat(64)}`;
const SRC = 'b'.repeat(64);

test('meta stream round-trips, including XDR padding', () => {
  const entries = [{ key: 'k', val: '' }, { key: 'rsver', val: '1.98.1' }, { key: 'bldopt', val: '--locked' }];
  assert.deepEqual(decodeMetaStream(encodeMetaStream(entries)), entries);
});

test('reads contractmetav0 from a WASM module', () => {
  const meta = producerMeta({ bldimg: IMG, bldopts: ['--locked'], sourceSha256: SRC });
  assert.deepEqual(readContractMeta(wasmWithMeta(meta)), meta);
});

test('rejects non-wasm input', () => {
  assert.throws(() => readContractMeta(new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8])), /not a WASM/);
});

test('recipe: valid SEP-58 metadata', () => {
  const meta = [{ key: 'rsver', val: '1.98.1' }, ...producerMeta({ bldimg: IMG, bldopts: ['--locked', '--package=hello'], sourceSha256: SRC, sourceUri: 'https://x.test/s.tar.gz' })];
  const { recipe, problems } = recipeFromMeta(meta);
  assert.ok(recipe);
  assert.deepEqual(problems, []);
  assert.deepEqual(recipe.bldargs, ['contract', 'build']);
  assert.equal(recipe.replayMeta.some((m) => m.key === 'rsver'), false, 'generated meta is not replayed');
});

test('recipe: rejects unpinned or non-allowlisted images', () => {
  assert.equal(recipeFromMeta([{ key: 'bldimg', val: 'stellar/stellar-cli:30.0.1' }, { key: 'source_sha256', val: SRC }]).recipe, undefined);
  const evil = `docker.io/evil/cli@sha256:${'a'.repeat(64)}`;
  assert.match(recipeFromMeta([{ key: 'bldimg', val: evil }, { key: 'source_sha256', val: SRC }]).problems.join(), /allowlist/);
});

test('recipe: absent metadata is not applicable', () => {
  assert.equal(recipeFromMeta([{ key: 'rsver', val: '1' }]).recipe, undefined);
});

test('docker args replay recipe and meta in order', () => {
  const meta = producerMeta({ bldimg: IMG, bldopts: ['--locked', '--optimize'], sourceSha256: SRC });
  const { recipe } = recipeFromMeta(meta);
  const args = dockerRunArgs(recipe!, { sourceDir: '/tmp/s', rustupToolchain: 'tc', platform: 'linux/amd64' });
  const i = args.indexOf(IMG);
  assert.deepEqual(args.slice(i, i + 5), [IMG, 'contract', 'build', '--locked', '--optimize']);
  const metas = args.filter((_, j) => args[j - 1] === '--meta');
  assert.deepEqual(metas, meta.map((m) => `${m.key}=${m.val}`));
  assert.ok(args.includes('RUSTUP_TOOLCHAIN=tc'));
});

const att = (verifier: string, verdict: 'Verified' | 'Mismatch'): Attestation => ({
  verifier,
  wasmHash: SRC,
  evidence: { verdict, sourceSha256: SRC, sourceUri: '', bldimg: IMG, evidenceUri: '' },
  ledger: 1,
  timestamp: 0,
});

test('summary follows the contract rule: threshold + mismatch veto', () => {
  assert.equal(summarize([att('A', 'Verified')], ['A', 'B'], 1).state, 'verified');
  assert.equal(summarize([att('A', 'Verified')], ['A', 'B'], 2).state, 'unverified');
  assert.equal(summarize([att('A', 'Verified'), att('B', 'Mismatch')], ['A', 'B'], 1).state, 'mismatch');
  assert.equal(summarize([att('X', 'Mismatch')], ['A'], 1).state, 'unverified', 'untrusted verifiers are ignored');
  assert.equal(summarize([att('X', 'Verified')], [], 1).state, 'unvetted');
});

test('badge renders state text and escapes label', () => {
  const svg = badgeSvg('mismatch', '<x>');
  assert.match(svg, /source mismatch/);
  assert.match(svg, /&#60;x&#62;/);
});

test('multi-arch index is detected, single-arch manifest is not', () => {
  assert.equal(isMultiArchManifest(JSON.stringify({ mediaType: 'application/vnd.oci.image.index.v1+json', manifests: [] })), true);
  assert.equal(isMultiArchManifest(JSON.stringify({ mediaType: 'application/vnd.docker.distribution.manifest.list.v2+json' })), true);
  assert.equal(isMultiArchManifest(JSON.stringify({ mediaType: 'application/vnd.oci.image.manifest.v1+json', layers: [] })), false);
});
