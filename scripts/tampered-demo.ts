// Tampered-contract demo: build examples/hello twice from the same commit.
//   honest:   a normal verifiable build (`provenance build`)
//   tampered: greeting() changed to "Pwned", but stamped with the HONEST SEP-58 metadata,
//             so the wasm claims the honest source while running different code.
// Deploy both, then `provenance verify <id> --source <honest archive>` gives
// VERIFIED for the honest one and MISMATCH (exit 2) for the tampered one.
//
// Usage (from the repo root): node scripts/tampered-demo.ts [--allow-dirty]
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildVerifiable } from '../cli/src/build.ts';
import { loadConfig } from '../cli/src/config.ts';
import { builtWasms, extractArchive } from '../cli/src/docker.ts';
import { dockerRunArgs } from '../cli/src/sep58.ts';

const cfg = loadConfig();
const image = process.env.PROVENANCE_IMAGE;
if (!image) throw new Error('set PROVENANCE_IMAGE to the single-arch stellar-cli digest (see README)');

const honest = buildVerifiable(cfg, {
  image,
  package: 'hello',
  outDir: 'dist/hello-honest',
  allowDirty: process.argv.includes('--allow-dirty'),
});

// Same archive, one-line change, same recipe (and so the same claimed source_sha256).
const src = extractArchive(honest.archive);
const lib = join(src, 'examples/hello/src/lib.rs');
const code = readFileSync(lib, 'utf8');
if (!code.includes('symbol_short!("Hello")')) throw new Error('unexpected hello source');
writeFileSync(lib, code.replace('symbol_short!("Hello")', 'symbol_short!("Pwned")'));

const args = dockerRunArgs(honest.recipe, {
  sourceDir: src,
  rustupToolchain: honest.toolchain,
  platform: cfg.dockerPlatform,
  user: cfg.dockerUser,
});
const r = spawnSync('docker', args, { stdio: ['ignore', 'inherit', 'inherit'] });
if (r.status !== 0) throw new Error(`tampered build failed (docker exited ${r.status})`);

const [tampered] = builtWasms(src);
mkdirSync('dist/hello-tampered', { recursive: true });
copyFileSync(tampered.file, 'dist/hello-tampered/hello.wasm');

console.log(`
honest:   dist/hello-honest/hello.wasm    ${honest.wasms[0].sha256}
tampered: dist/hello-tampered/hello.wasm  ${tampered.sha256}
source:   ${honest.archive}  (both claim source_sha256 ${honest.sourceSha256})

Next:
  stellar contract deploy --wasm dist/hello-honest/hello.wasm --source provenance --network testnet --alias hello-honest
  stellar contract deploy --wasm dist/hello-tampered/hello.wasm --source provenance --network testnet --alias hello-tampered
  npm --prefix cli run provenance -- verify <id> --source ${honest.archive} --attest`);
