// Producer side: build a contract so that anyone can SEP-58-verify it later.
// Stands in for `stellar contract build --verifiable`, which isn't released in CLI 30.0.1.
//
//   git archive HEAD → source.tar.gz → sha256 → docker run <pinned image> contract build
//     --locked --package=<p> --optimize --meta bldimg=… --meta bldopt=… --meta source_sha256=…
//
// The build runs from the *extracted archive*, exactly as a verifier will, so the result is
// reproducible by construction (given a deterministic toolchain).
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import type { Config } from './config.ts';
import { assertSingleArch, builtWasms, extractArchive, resolveToolchain, run } from './docker.ts';
import { BLDIMG_RE, dockerRunArgs, producerMeta, type Recipe } from './sep58.ts';
import { sha256Hex } from './wasm-meta.ts';

export interface BuildOptions {
  image: string;
  package: string;
  sourceUri?: string;
  outDir: string;
  allowDirty?: boolean;
  extraOpts?: string[];
}

export function buildVerifiable(cfg: Config, o: BuildOptions) {
  if (!BLDIMG_RE.test(o.image)) {
    throw new Error(`--image must be registry-qualified and digest-pinned, e.g. docker.io/stellar/stellar-cli@sha256:<64 hex>`);
  }
  assertSingleArch(o.image);
  const repo = run('git', ['rev-parse', '--show-toplevel'], { quiet: true }).trim();
  if (!o.allowDirty && run('git', ['status', '--porcelain'], { cwd: repo, quiet: true }).trim()) {
    throw new Error('working tree is dirty; commit first (the archive is made from HEAD) or pass --allow-dirty');
  }
  const commit = run('git', ['rev-parse', 'HEAD'], { cwd: repo, quiet: true }).trim();
  const outDir = resolve(o.outDir);
  mkdirSync(outDir, { recursive: true });

  const name = `${basename(repo)}-${commit.slice(0, 12)}`;
  const archive = join(outDir, `${name}.tar.gz`);
  // Fixed mtime + prefix keep the archive itself deterministic for a given commit.
  run('git', ['-c', 'tar.tar.gz.command=gzip -cn', 'archive', '--format=tar.gz', `--prefix=${name}/`, '-o', archive, commit], { cwd: repo, quiet: true });
  const sourceSha256 = sha256Hex(readFileSync(archive));

  const bldopts = ['--locked', `--package=${o.package}`, '--optimize', ...(o.extraOpts ?? [])];
  const recipe: Recipe = {
    bldimg: o.image,
    bldargs: ['contract', 'build'],
    bldopts,
    sourceSha256,
    sourceUri: o.sourceUri,
    replayMeta: producerMeta({ bldimg: o.image, bldopts, sourceSha256, sourceUri: o.sourceUri }),
  };

  const sourceDir = extractArchive(archive);
  const toolchain = resolveToolchain(o.image, cfg.dockerPlatform);
  const args = dockerRunArgs(recipe, { sourceDir, rustupToolchain: toolchain, platform: cfg.dockerPlatform, user: cfg.dockerUser });
  console.error(`$ docker ${args.join(' ')}`);
  const r = spawnSync('docker', args, { stdio: ['ignore', 'inherit', 'inherit'] });
  if (r.status !== 0) throw new Error(`build failed (docker exited ${r.status})`);

  const wasms = builtWasms(sourceDir).map((w) => {
    const dest = join(outDir, basename(w.file));
    copyFileSync(w.file, dest);
    return { file: dest, sha256: w.sha256 };
  });
  return { commit, archive, sourceSha256, toolchain, recipe, wasms };
}
