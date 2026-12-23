// Turn on-chain attestations into one verdict, using the consumer's trust policy.
import type { Attestation } from './chain.ts';

export type State = 'verified' | 'mismatch' | 'unverified' | 'unvetted';

export interface Summary {
  state: State;
  verified: number;
  mismatched: number;
  trustedCount: number;
  threshold: number;
}

/**
 * Same rule as the contract's `is_verified`: a trusted Mismatch vetoes, otherwise at least
 * `threshold` trusted Verified. With no trusted list configured, any verifier counts but the
 * state is reported as `unvetted` rather than `verified`.
 */
export function summarize(atts: Attestation[], trusted: string[], threshold: number): Summary {
  const pool = trusted.length ? atts.filter((a) => trusted.includes(a.verifier)) : atts;
  const verified = pool.filter((a) => a.evidence.verdict === 'Verified').length;
  const mismatched = pool.filter((a) => a.evidence.verdict === 'Mismatch').length;
  let state: State = 'unverified';
  if (mismatched > 0) state = 'mismatch';
  else if (verified >= Math.max(1, threshold)) state = trusted.length ? 'verified' : 'unvetted';
  return { state, verified, mismatched, trustedCount: trusted.length, threshold };
}
