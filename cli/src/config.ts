import { fileURLToPath } from 'node:url';
import { Networks } from '@stellar/stellar-sdk';
import { DEFAULT_IMAGE_ALLOW } from './sep58.ts';

// .env in the current directory, else in the repo root (npm --prefix cli runs from cli/).
for (const file of ['.env', fileURLToPath(new URL('../../.env', import.meta.url))]) {
  try {
    process.loadEnvFile(file);
    break;
  } catch {
    // no .env here: try the next one
  }
}

const NETWORKS: Record<string, { rpcUrl: string; passphrase: string }> = {
  testnet: { rpcUrl: 'https://soroban-testnet.stellar.org', passphrase: Networks.TESTNET },
  mainnet: { rpcUrl: 'https://mainnet.sorobanrpc.com', passphrase: Networks.PUBLIC },
};

export interface Config {
  network: string;
  rpcUrl: string;
  networkPassphrase: string;
  registryId?: string;
  /** Secret key of the verifier account. Test keys only; never commit it. */
  secret?: string;
  trusted: string[];
  threshold: number;
  imageAllow: string[];
  dockerPlatform?: string;
  dockerUser?: string;
  port: number;
}

export function loadConfig(env = process.env): Config {
  const network = env.PROVENANCE_NETWORK ?? 'testnet';
  const preset = NETWORKS[network];
  if (!preset && !env.PROVENANCE_RPC_URL) throw new Error(`unknown network '${network}'; set PROVENANCE_RPC_URL`);
  const list = (v?: string) => (v ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  return {
    network,
    rpcUrl: env.PROVENANCE_RPC_URL ?? preset.rpcUrl,
    networkPassphrase: env.PROVENANCE_NETWORK_PASSPHRASE ?? preset.passphrase,
    registryId: env.PROVENANCE_REGISTRY_ID || undefined,
    secret: env.PROVENANCE_SECRET || undefined,
    trusted: list(env.PROVENANCE_TRUSTED),
    threshold: Number(env.PROVENANCE_THRESHOLD ?? 1),
    imageAllow: list(env.PROVENANCE_IMAGE_ALLOW).length ? list(env.PROVENANCE_IMAGE_ALLOW) : DEFAULT_IMAGE_ALLOW,
    dockerPlatform: env.PROVENANCE_DOCKER_PLATFORM ?? 'linux/amd64',
    dockerUser: env.PROVENANCE_DOCKER_USER || undefined,
    port: Number(env.PORT ?? 8787),
  };
}
