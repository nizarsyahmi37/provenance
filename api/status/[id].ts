// Vercel function: GET /api/status/<contract id> -> verdict, attestations and SEP-58 metadata.
// Same logic as `provenance serve`; Vercel's CDN caches responses instead of the server's memory.
import { StrKey } from '@stellar/stellar-sdk';
import { loadConfig } from '../../cli/src/config.ts';
import { contractStatus } from '../../cli/src/server.ts';

const cfg = loadConfig();
const json = (status: number, body: unknown, cache = 'no-store') =>
  new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': cache },
  });

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const id = url.searchParams.get('id') ?? url.pathname.split('/').pop() ?? '';
  if (!StrKey.isValidContract(id)) return json(400, { error: 'invalid contract id' });
  try {
    return json(200, await contractStatus(cfg, id), 'public, s-maxage=60, stale-while-revalidate=300');
  } catch (e) {
    return json(502, { error: (e as Error).message });
  }
}
