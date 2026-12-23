// SEP-58 strict verification: rebuild the deployed WASM from its recorded recipe and
// byte-compare. Mirrors SEP-58 §1–§3 / Appendix A.
import { spawnSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Config } from './config.ts';
import { builtWasms, extractArchive, resolveToolchain } from './docker.ts';
import { dockerRunArgs, recipeFromMeta, type Recipe } from './sep58.ts';
import { readContractMeta, sha256Hex } from './wasm-meta.ts';

export type VerifyStatus = 'verified' | 'mismatch' | 'notApplicable';

export interface VerifyResult {
  status: VerifyStatus;
  wasmHash: string;
  recipe?: Recipe;
  problems: string[];
  rebuilt: { file: string; sha256: string }[];
  toolchain?: string;
}

async function obtainSource(recipe: Recipe, localPath?: string): Promise<string> {
  let file = localPath;
  if (!file) {
    if (!recipe.sourceUri) throw new Error("no 'source_uri' in metadata; pass --source <archive>");
    const res = await fetch(recipe.sourceUri);
    if (!res.ok) throw new Error(`download ${recipe.sourceUri} failed: HTTP ${res.status}`);
    const name = new URL(recipe.sourceUri).pathname.split('/').pop() || 'source.tar.gz';
    file = join(mkdtempSync(join(tmpdir(), 'provenance-dl-')), name);
    writeFileSync(file, new Uint8Array(await res.arrayBuffer()));
  }
  const got = sha256Hex(readFileSync(file));
  if (got !== recipe.sourceSha256) {
    throw new Error(`source archive sha256 ${got} does not match recorded source_sha256 ${recipe.sourceSha256}`);
  }
  return file;
}

export async function verifyWasm(
  cfg: Config,
  wasm: Uint8Array,
  opts: { source?: string; offline?: boolean } = {},
): Promise<VerifyResult> {
  const wasmHash = sha256Hex(wasm);
  const { recipe, problems } = recipeFromMeta(readContractMeta(wasm), cfg.imageAllow);
  if (!recipe) return { status: 'notApplicable', wasmHash, problems, rebuilt: [] };

  const archive = await obtainSource(recipe, opts.source);
  const sourceDir = extractArchive(archive);
  const toolchain = resolveToolchain(recipe.bldimg, cfg.dockerPlatform);
  const args = dockerRunArgs(recipe, {
    sourceDir,
    rustupToolchain: toolchain,
    platform: cfg.dockerPlatform,
    user: cfg.dockerUser,
    offline: opts.offline,
  });
  console.error(`$ docker ${args.join(' ')}`);
  const r = spawnSync('docker', args, { stdio: ['ignore', 'inherit', 'inherit'] });
  if (r.status !== 0) throw new Error(`rebuild failed (docker exited ${r.status})`);

  const rebuilt = builtWasms(sourceDir);
  const match = rebuilt.some((w) => w.sha256 === wasmHash);
  return { status: match ? 'verified' : 'mismatch', wasmHash, recipe, problems, rebuilt, toolchain };
}
