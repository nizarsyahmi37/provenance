// provenance CLI entry point.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { StrKey } from '@stellar/stellar-sdk';
import { buildVerifiable } from './build.ts';
import { attest, fetchContractWasm, listAttestations } from './chain.ts';
import { loadConfig } from './config.ts';
import { recipeFromMeta } from './sep58.ts';
import { serve } from './server.ts';
import { summarize } from './status.ts';
import { verifyWasm } from './verify.ts';
import { readContractMeta, sha256Hex } from './wasm-meta.ts';

const HELP = `provenance: verify Soroban contracts against their source (SEP-58), attest on Stellar

Usage:
  provenance inspect <contractId> | --wasm <file>       hash + SEP-58 metadata + recipe check
  provenance build --image <ref@sha256:…> --package <crate> [--source-uri <url>] [--out dist] [--allow-dirty]
  provenance verify <contractId> | --wasm <file> [--source <archive>] [--attest] [--evidence-uri <url>] [--offline]
  provenance status <contractId>                          attestations + verdict under your trust policy
  provenance serve                                        API + badge + look-up page (PORT, default 8787)

Configuration comes from the environment or .env (see .env.example).
Add --json to inspect/verify/status for machine-readable output.
Exit codes for verify: 0 verified, 2 mismatch, 3 not applicable, 1 error.`;

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    wasm: { type: 'string' },
    source: { type: 'string' },
    image: { type: 'string' },
    package: { type: 'string' },
    'source-uri': { type: 'string' },
    out: { type: 'string', default: 'dist' },
    'allow-dirty': { type: 'boolean' },
    attest: { type: 'boolean' },
    'evidence-uri': { type: 'string', default: '' },
    offline: { type: 'boolean' },
    json: { type: 'boolean' },
    help: { type: 'boolean', short: 'h' },
  },
});

const [cmd, target] = positionals;
const cfg = loadConfig();
const print = (human: string, data: unknown) => console.log(values.json ? JSON.stringify(data, null, 2) : human);

async function loadWasm(): Promise<{ wasm: Uint8Array; origin: string }> {
  if (values.wasm) return { wasm: new Uint8Array(readFileSync(values.wasm)), origin: values.wasm };
  if (!target || !StrKey.isValidContract(target)) throw new Error('expected a contract id (C…) or --wasm <file>');
  return { wasm: await fetchContractWasm(cfg, target), origin: `${target} on ${cfg.network}` };
}

async function main() {
  switch (cmd) {
    case 'inspect': {
      const { wasm, origin } = await loadWasm();
      const meta = readContractMeta(wasm);
      const { recipe, problems } = recipeFromMeta(meta, cfg.imageAllow);
      const lines = [
        `wasm:      ${origin}`,
        `sha256:    ${sha256Hex(wasm)}`,
        `meta:`,
        ...meta.map((m) => `  ${m.key} = ${m.val}`),
        `SEP-58:    ${recipe ? 'verifiable' : 'not verifiable'}`,
        ...problems.map((p) => `  - ${p}`),
      ];
      print(lines.join('\n'), { origin, wasmHash: sha256Hex(wasm), meta, verifiable: !!recipe, problems });
      return 0;
    }
    case 'build': {
      if (!values.image || !values.package) throw new Error('build needs --image and --package');
      const r = buildVerifiable(cfg, {
        image: values.image,
        package: values.package,
        sourceUri: values['source-uri'],
        outDir: values.out!,
        allowDirty: values['allow-dirty'],
      });
      print(
        [
          `commit:        ${r.commit}`,
          `archive:       ${r.archive}`,
          `source_sha256: ${r.sourceSha256}`,
          `toolchain:     ${r.toolchain}`,
          ...r.wasms.map((w) => `wasm:          ${w.file}\n  sha256:      ${w.sha256}`),
          r.recipe.sourceUri ? '' : `\nNo --source-uri given: upload the archive and pass its URL so others can verify without asking you.`,
        ].join('\n'),
        r,
      );
      return 0;
    }
    case 'verify': {
      const { wasm, origin } = await loadWasm();
      const r = await verifyWasm(cfg, wasm, { source: values.source, offline: values.offline });
      const human = [
        `target:    ${origin}`,
        `sha256:    ${r.wasmHash}`,
        ...r.rebuilt.map((w) => `rebuilt:   ${w.sha256}  ${w.file.split('/').pop()}`),
        ...r.problems.map((p) => `note:      ${p}`),
        `result:    ${r.status.toUpperCase()}`,
      ];
      let attestation: unknown;
      // Show the verdict first, so a failed attest doesn't hide a 10-minute rebuild's result.
      if (values.attest && !values.json) console.error(human.join('\n'));
      if (values.attest) {
        if (r.status === 'notApplicable' || !r.recipe) throw new Error('nothing to attest: no SEP-58 recipe');
        attestation = await attest(cfg, r.wasmHash, {
          verdict: r.status === 'verified' ? 'Verified' : 'Mismatch',
          sourceSha256: r.recipe.sourceSha256,
          sourceUri: r.recipe.sourceUri ?? '',
          bldimg: r.recipe.bldimg,
          evidenceUri: values['evidence-uri'] ?? '',
        });
        human.push(`attested:  ${JSON.stringify(attestation)}`);
      }
      print(human.join('\n'), { ...r, attestation });
      return { verified: 0, mismatch: 2, notApplicable: 3 }[r.status];
    }
    case 'status': {
      if (!target || !StrKey.isValidContract(target)) throw new Error('expected a contract id (C…)');
      const wasm = await fetchContractWasm(cfg, target);
      const wasmHash = sha256Hex(wasm);
      const atts = await listAttestations(cfg, wasmHash);
      const s = summarize(atts, cfg.trusted, cfg.threshold);
      print(
        [
          `contract:  ${target} (${cfg.network})`,
          `sha256:    ${wasmHash}`,
          `state:     ${s.state}  (${s.verified} verified, ${s.mismatched} mismatch; trusted=${s.trustedCount || 'any'}, threshold=${s.threshold})`,
          ...atts.map((a) => `  ${a.evidence.verdict.padEnd(8)} by ${a.verifier} @ledger ${a.ledger}`),
        ].join('\n'),
        { contractId: target, wasmHash, summary: s, attestations: atts },
      );
      return 0;
    }
    case 'serve':
      serve(cfg);
      return undefined;
    default:
      console.log(HELP);
      return cmd && !values.help ? 1 : 0;
  }
}

main().then(
  (code) => {
    if (code !== undefined) process.exitCode = code;
  },
  (e: Error) => {
    console.error(`error: ${e.message}`);
    process.exitCode = 1;
  },
);
