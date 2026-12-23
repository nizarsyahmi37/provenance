// Helpers for running the pinned build image and handling source archives.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, statSync, chmodSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { sha256Hex } from './wasm-meta.ts';

export function run(cmd: string, args: string[], opts: { cwd?: string; quiet?: boolean } = {}): string {
  const r = spawnSync(cmd, args, {
    cwd: opts.cwd,
    encoding: 'utf8',
    stdio: opts.quiet ? ['ignore', 'pipe', 'pipe'] : ['ignore', 'pipe', 'inherit'],
    maxBuffer: 64 * 1024 * 1024,
  });
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error(`${cmd} ${args.slice(0, 3).join(' ')} … exited ${r.status}${r.stderr ? `\n${r.stderr}` : ''}`);
  return r.stdout;
}

/** SEP-58: resolve the image's default toolchain so rust-toolchain.toml can't swap it. */
export function resolveToolchain(image: string, platform?: string): string {
  const args = ['run', '--rm', '--entrypoint', 'rustup'];
  if (platform) args.push('--platform', platform);
  args.push(image, 'default');
  return run('docker', args, { quiet: true }).trim().split(/\s+/)[0];
}

/** Extract a .tar / .tar.gz / .tgz / .zip archive; returns the single top-level directory. */
export function extractArchive(archive: string): string {
  const dir = mkdtempSync(join(tmpdir(), 'provenance-src-'));
  if (archive.endsWith('.zip')) run('unzip', ['-q', archive, '-d', dir], { quiet: true });
  else run('tar', ['-xf', archive, '-C', dir], { quiet: true });
  const entries = readdirSync(dir).filter((e) => !e.startsWith('.'));
  if (entries.length !== 1 || !statSync(join(dir, entries[0])).isDirectory()) {
    throw new Error(`source archive must contain exactly one top-level directory (found: ${entries.join(', ')})`);
  }
  const root = join(dir, entries[0]);
  // The image may run as a different uid than the host; make the tree writable for the build.
  run('chmod', ['-R', 'a+rwX', dir], { quiet: true });
  chmodSync(dir, 0o777);
  return root;
}

/** sha256 of every .wasm in target/wasm32v1-none/release (the build output). */
export function builtWasms(sourceDir: string): { file: string; sha256: string }[] {
  const out = join(sourceDir, 'target', 'wasm32v1-none', 'release');
  let files: string[] = [];
  try {
    files = readdirSync(out).filter((f) => f.endsWith('.wasm'));
  } catch {
    return [];
  }
  return files.map((f) => ({ file: join(out, f), sha256: sha256Hex(readFileSync(join(out, f))) }));
}

/** True if a raw manifest (from `docker buildx imagetools inspect --raw`) is a multi-arch index. */
export function isMultiArchManifest(raw: string): boolean {
  const m = JSON.parse(raw) as { mediaType?: string; manifests?: unknown[] };
  if (m.mediaType) return /image\.index|manifest\.list/.test(m.mediaType);
  return Array.isArray(m.manifests);
}

/** SEP-58: bldimg must name one platform's image, not a multi-arch index. */
export function assertSingleArch(image: string): void {
  const raw = run('docker', ['buildx', 'imagetools', 'inspect', '--raw', image], { quiet: true });
  if (isMultiArchManifest(raw)) {
    throw new Error(
      `${image} is a multi-arch index; SEP-58 needs a single-arch digest.\n` +
        `Run: docker buildx imagetools inspect ${image.split('@')[0]} and use the linux/amd64 digest.`,
    );
  }
}
