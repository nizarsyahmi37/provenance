// Stellar RPC and AttestationRegistry access.
import { contract, Keypair, rpc } from '@stellar/stellar-sdk';
import type { Config } from './config.ts';

export async function fetchContractWasm(cfg: Config, contractId: string): Promise<Uint8Array> {
  const server = new rpc.Server(cfg.rpcUrl, { allowHttp: cfg.rpcUrl.startsWith('http://') });
  return new Uint8Array(await server.getContractWasmByContractId(contractId));
}

export type VerdictName = 'Verified' | 'Mismatch';
const VERDICTS: VerdictName[] = ['Verified', 'Mismatch'];

export interface Evidence {
  verdict: VerdictName;
  sourceSha256: string;
  sourceUri: string;
  bldimg: string;
  evidenceUri: string;
}

export interface Attestation {
  verifier: string;
  wasmHash: string;
  evidence: Evidence;
  ledger: number;
  timestamp: number;
}

// Methods are generated at runtime from the on-chain contract spec.
type DynamicClient = contract.Client & Record<string, (args: Record<string, unknown>) => Promise<contract.AssembledTransaction<unknown>>>;

async function client(cfg: Config, signing: boolean): Promise<DynamicClient> {
  if (!cfg.registryId) throw new Error('PROVENANCE_REGISTRY_ID is not set (deploy the registry first: scripts/deploy-testnet.sh)');
  const opts: contract.ClientOptions = {
    contractId: cfg.registryId,
    networkPassphrase: cfg.networkPassphrase,
    rpcUrl: cfg.rpcUrl,
    allowHttp: cfg.rpcUrl.startsWith('http://'),
  };
  if (signing) {
    if (!cfg.secret) throw new Error('PROVENANCE_SECRET is not set (verifier test key)');
    const kp = Keypair.fromSecret(cfg.secret);
    Object.assign(opts, { publicKey: kp.publicKey(), ...contract.basicNodeSigner(kp, cfg.networkPassphrase) });
  }
  return (await contract.Client.from(opts)) as DynamicClient;
}

function fromChain(raw: any): Attestation {
  return {
    verifier: String(raw.verifier),
    wasmHash: Buffer.from(raw.wasm_hash).toString('hex'),
    evidence: {
      verdict: VERDICTS[Number(raw.evidence.verdict)] ?? 'Mismatch',
      sourceSha256: Buffer.from(raw.evidence.source_sha256).toString('hex'),
      sourceUri: String(raw.evidence.source_uri),
      bldimg: String(raw.evidence.bldimg),
      evidenceUri: String(raw.evidence.evidence_uri),
    },
    ledger: Number(raw.ledger),
    timestamp: Number(raw.timestamp),
  };
}

export async function listAttestations(cfg: Config, wasmHash: string): Promise<Attestation[]> {
  const c = await client(cfg, false);
  const tx = await c.attestations({ wasm_hash: Buffer.from(wasmHash, 'hex') });
  return ((tx.result as unknown[]) ?? []).map(fromChain);
}

// Right after a long Docker rebuild the first RPC calls sometimes fail with "fetch failed"
// (seen on macOS with Docker Desktop). Retry network-level failures with backoff, about 30s
// in total; re-attesting is safe because a verifier's attestation for a hash is replaced.
async function withRetry<T>(fn: () => Promise<T>, tries = 5): Promise<T> {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i >= tries || (err as Error)?.message !== 'fetch failed') throw err;
      console.error(`network error (${(err as Error & { cause?: Error }).cause?.message ?? 'fetch failed'}), retry ${i}/${tries - 1}`);
      await new Promise((r) => setTimeout(r, 2000 * 2 ** (i - 1)));
    }
  }
}

export function attest(cfg: Config, wasmHash: string, e: Evidence): Promise<{ verifier: string; txHash?: string }> {
  return withRetry(() => attestOnce(cfg, wasmHash, e));
}

async function attestOnce(cfg: Config, wasmHash: string, e: Evidence): Promise<{ verifier: string; txHash?: string }> {
  const c = await client(cfg, true);
  const verifier = Keypair.fromSecret(cfg.secret!).publicKey();
  const tx = await c.attest({
    verifier,
    wasm_hash: Buffer.from(wasmHash, 'hex'),
    evidence: {
      verdict: VERDICTS.indexOf(e.verdict),
      source_sha256: Buffer.from(e.sourceSha256, 'hex'),
      source_uri: e.sourceUri,
      bldimg: e.bldimg,
      evidence_uri: e.evidenceUri,
    },
  });
  const sent = await tx.signAndSend();
  return { verifier, txHash: sent.sendTransactionResponse?.hash };
}
