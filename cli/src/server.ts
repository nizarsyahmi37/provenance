// `provenance serve`: JSON API, SVG badge and the look-up page.
//   GET /api/status/:contractId   → { contractId, wasmHash, summary, attestations, meta }
//   GET /badge/:contractId.svg    → badge
//   GET /                         → web/index.html
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { StrKey } from '@stellar/stellar-sdk';
import { badgeSvg } from './badge.ts';
import { fetchContractWasm, listAttestations } from './chain.ts';
import type { Config } from './config.ts';
import { summarize } from './status.ts';
import { readContractMeta, sha256Hex } from './wasm-meta.ts';

const TTL_MS = 60_000;
const cache = new Map<string, { at: number; value: unknown }>();

export async function contractStatus(cfg: Config, contractId: string) {
  const hit = cache.get(contractId);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value as Awaited<ReturnType<typeof compute>>;
  const value = await compute(cfg, contractId);
  cache.set(contractId, { at: Date.now(), value });
  return value;
}

async function compute(cfg: Config, contractId: string) {
  const wasm = await fetchContractWasm(cfg, contractId);
  const wasmHash = sha256Hex(wasm);
  const attestations = await listAttestations(cfg, wasmHash);
  return {
    contractId,
    network: cfg.network,
    wasmHash,
    summary: summarize(attestations, cfg.trusted, cfg.threshold),
    trusted: cfg.trusted,
    attestations,
    meta: readContractMeta(wasm),
  };
}

export function serve(cfg: Config) {
  const page = readFileSync(fileURLToPath(new URL('../../web/index.html', import.meta.url)), 'utf8');
  const server = createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const send = (code: number, type: string, body: string, extra: Record<string, string> = {}) => {
      res.writeHead(code, { 'content-type': type, 'access-control-allow-origin': '*', ...extra });
      res.end(body);
    };
    try {
      const api = url.pathname.match(/^\/api\/status\/([A-Z0-9]+)$/);
      const badge = url.pathname.match(/^\/badge\/([A-Z0-9]+)\.svg$/);
      const id = api?.[1] ?? badge?.[1];
      if (id && !StrKey.isValidContract(id)) return send(400, 'application/json', JSON.stringify({ error: 'invalid contract id' }));
      if (api) return send(200, 'application/json', JSON.stringify(await contractStatus(cfg, id!), null, 2));
      if (badge) {
        let state: 'verified' | 'mismatch' | 'unverified' | 'unvetted' = 'unverified';
        try {
          state = (await contractStatus(cfg, id!)).summary.state;
        } catch {
          // unknown contract or RPC error: show "unverified"
        }
        return send(200, 'image/svg+xml', badgeSvg(state), { 'cache-control': 'max-age=60' });
      }
      if (url.pathname === '/') return send(200, 'text/html; charset=utf-8', page, { 'cache-control': 'no-cache' });
      send(404, 'application/json', JSON.stringify({ error: 'not found' }));
    } catch (e) {
      send(502, 'application/json', JSON.stringify({ error: (e as Error).message }));
    }
  });
  server.listen(cfg.port, () => console.log(`provenance: http://localhost:${cfg.port}  (network: ${cfg.network}, registry: ${cfg.registryId ?? 'unset'})`));
  return server;
}
