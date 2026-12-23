// Vercel function: GET /badge/<contract id>.svg (rewritten to /api/badge/<id>) -> SVG badge.
// Unknown contracts and RPC errors render as "unverified" so READMEs never show a broken image.
import { StrKey } from '@stellar/stellar-sdk';
import { badgeSvg } from '../../cli/src/badge.ts';
import { loadConfig } from '../../cli/src/config.ts';
import { contractStatus } from '../../cli/src/server.ts';
import type { State } from '../../cli/src/status.ts';

const cfg = loadConfig();

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const id = (url.searchParams.get('id') ?? url.pathname.split('/').pop() ?? '').replace(/\.svg$/, '');
  let state: State = 'unverified';
  if (StrKey.isValidContract(id)) {
    try {
      state = (await contractStatus(cfg, id)).summary.state;
    } catch {
      // unknown contract or RPC error: keep "unverified"
    }
  }
  return new Response(badgeSvg(state), {
    headers: {
      'content-type': 'image/svg+xml',
      'access-control-allow-origin': '*',
      'cache-control': 'public, s-maxage=60, stale-while-revalidate=300',
    },
  });
}
