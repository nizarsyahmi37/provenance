// SEP-58 (Draft v0.6.0) recipe handling: read build metadata from a WASM and turn it into
// the exact `docker run` invocation a verifier must replay.
// Spec: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0058.md

import type { MetaEntry } from './wasm-meta.ts';

export const BLDIMG_RE =
  /^(?:localhost(?::\d+)?|[^\s@/]*[.:][^\s@/]*)\/[^\s@]+@sha256:[0-9a-f]{64}$/;
export const BLDOPT_RE = /^--[A-Za-z][A-Za-z0-9_-]*(=.+)?$/;
export const SHA256_RE = /^[0-9a-f]{64}$/;
export const SOURCE_URI_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:\S+$/;

/** Meta written by the toolchain itself on every build; it must not be replayed via --meta. */
export const GENERATED_KEYS = new Set(['rsver', 'rssdkver', 'cliver']);

/** Images this verifier is willing to run. Override with PROVENANCE_IMAGE_ALLOW (comma list of prefixes). */
export const DEFAULT_IMAGE_ALLOW = ['docker.io/stellar/stellar-cli'];

export interface Recipe {
  bldimg: string;
  bldargs: string[];
  bldopts: string[];
  sourceSha256: string;
  sourceUri?: string;
  /** Every non-generated meta entry, in original order, replayed with --meta. */
  replayMeta: MetaEntry[];
}

export interface RecipeResult {
  recipe?: Recipe;
  problems: string[];
}

export function recipeFromMeta(meta: MetaEntry[], imageAllow = DEFAULT_IMAGE_ALLOW): RecipeResult {
  const problems: string[] = [];
  const all = (k: string) => meta.filter((m) => m.key === k).map((m) => m.val);
  const one = (k: string) => {
    const v = all(k);
    if (v.length > 1) problems.push(`'${k}' appears ${v.length} times`);
    return v[0];
  };

  const bldimg = one('bldimg');
  const sourceSha256 = one('source_sha256');
  const sourceUri = one('source_uri');
  const bldargs = all('bldarg');
  const bldopts = all('bldopt');

  if (!bldimg) problems.push("missing 'bldimg' (no SEP-58 build metadata)");
  else {
    if (!BLDIMG_RE.test(bldimg)) problems.push(`'bldimg' is not a registry-qualified, digest-pinned reference: ${bldimg}`);
    if (!imageAllow.some((p) => bldimg.startsWith(p))) problems.push(`'bldimg' not in image allowlist: ${bldimg}`);
  }
  if (!sourceSha256) problems.push("missing 'source_sha256'");
  else if (!SHA256_RE.test(sourceSha256)) problems.push(`'source_sha256' is not 64 lowercase hex chars`);
  if (sourceUri && !SOURCE_URI_RE.test(sourceUri)) problems.push(`'source_uri' is not a URI: ${sourceUri}`);
  for (const o of bldopts) if (!BLDOPT_RE.test(o)) problems.push(`invalid 'bldopt': ${o}`);
  if (bldimg && !bldopts.includes('--locked')) problems.push("warning: 'bldopt' lacks --locked; rebuild is unlikely to be reproducible");

  const fatal = problems.filter((p) => !p.startsWith('warning:'));
  if (fatal.length > 0 || !bldimg || !sourceSha256) return { problems };
  return {
    problems,
    recipe: {
      bldimg,
      bldargs: bldargs.length > 0 ? bldargs : ['contract', 'build'],
      bldopts,
      sourceSha256,
      sourceUri,
      replayMeta: meta.filter((m) => !GENERATED_KEYS.has(m.key)),
    },
  };
}

export interface DockerOptions {
  sourceDir: string;
  rustupToolchain?: string;
  platform?: string;
  user?: string;
  /** Disable container networking. Only works if dependencies are vendored in the source archive. */
  offline?: boolean;
}

/** Arguments for `docker run …` that replay the recipe inside the pinned image. */
export function dockerRunArgs(recipe: Recipe, o: DockerOptions): string[] {
  const args = ['run', '--rm', '-v', `${o.sourceDir}:/source`, '-w', '/source'];
  if (o.offline) args.push('--network', 'none');
  if (o.platform) args.push('--platform', o.platform);
  if (o.user) args.push('--user', o.user);
  if (o.rustupToolchain) args.push('-e', `RUSTUP_TOOLCHAIN=${o.rustupToolchain}`);
  args.push(recipe.bldimg, ...recipe.bldargs, ...recipe.bldopts);
  for (const m of recipe.replayMeta) args.push('--meta', `${m.key}=${m.val}`);
  return args;
}

/** Meta entries a producer should stamp so that a verifier can replay the build. */
export function producerMeta(p: { bldimg: string; bldopts: string[]; sourceSha256: string; sourceUri?: string }): MetaEntry[] {
  const meta: MetaEntry[] = [{ key: 'bldimg', val: p.bldimg }];
  for (const o of p.bldopts) meta.push({ key: 'bldopt', val: o });
  meta.push({ key: 'source_sha256', val: p.sourceSha256 });
  if (p.sourceUri) meta.push({ key: 'source_uri', val: p.sourceUri });
  return meta;
}
