#![no_std]
//! # Provenance AttestationRegistry
//!
//! A permissionless registry where independent verifiers publish the result of a
//! SEP-58 reproducible rebuild of a Soroban WASM.
//!
//! * Attestations are keyed by **WASM hash** (contracts can be upgraded; the hash is
//!   what was actually verified). Resolve contract ID → WASM hash off-chain via RPC.
//! * Anyone can attest; **consumers decide whom to trust** with [`AttestationRegistry::is_verified`],
//!   passing their own trusted verifier set and threshold.
//! * A `Mismatch` from any trusted verifier vetoes the result, so disagreements surface instead
//!   of being outvoted.
//!
//! A verified build proves the bytes came from the stated source. It does **not** prove the
//! code is safe.
use soroban_sdk::{
    contract, contracterror, contractevent, contractimpl, contracttype, Address, BytesN, Env,
    String, Vec,
};

/// Maximum number of distinct verifiers stored per WASM hash.
pub const MAX_VERIFIERS: u32 = 32;

#[contracttype]
#[derive(Clone, Copy, Debug, Eq, PartialEq)]
#[repr(u32)]
pub enum Verdict {
    /// The rebuilt WASM is byte-identical to the deployed WASM.
    Verified = 0,
    /// The rebuild completed but produced different bytes.
    Mismatch = 1,
}

/// What the verifier checked. Large artifacts (logs, full evidence JSON) live off-chain
/// at `evidence_uri`; only their identifiers are stored here.
#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Evidence {
    pub verdict: Verdict,
    /// SEP-58 `source_sha256` of the source archive that was rebuilt.
    pub source_sha256: BytesN<32>,
    /// SEP-58 `source_uri` (may be empty if the source was supplied out of band).
    pub source_uri: String,
    /// SEP-58 `bldimg`: digest-pinned build image used for the rebuild.
    pub bldimg: String,
    /// Optional link to the verifier's full evidence/log bundle.
    pub evidence_uri: String,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Attestation {
    pub verifier: Address,
    pub wasm_hash: BytesN<32>,
    pub evidence: Evidence,
    pub ledger: u32,
    pub timestamp: u64,
}

#[contracttype]
#[derive(Clone)]
enum DataKey {
    Attestation(BytesN<32>, Address),
    Verifiers(BytesN<32>),
}

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum Error {
    NotFound = 1,
    TooManyVerifiers = 2,
    InvalidThreshold = 3,
    MissingBuildImage = 4,
}

#[contractevent]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Attested {
    #[topic]
    pub wasm_hash: BytesN<32>,
    #[topic]
    pub verifier: Address,
    pub verdict: Verdict,
}

#[contractevent]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Revoked {
    #[topic]
    pub wasm_hash: BytesN<32>,
    #[topic]
    pub verifier: Address,
}

#[contract]
pub struct AttestationRegistry;

fn bump<K: soroban_sdk::IntoVal<Env, soroban_sdk::Val>>(env: &Env, key: &K) {
    let max = env.storage().max_ttl();
    env.storage().persistent().extend_ttl(key, max / 2, max);
}

fn verifier_list(env: &Env, wasm_hash: &BytesN<32>) -> Vec<Address> {
    env.storage()
        .persistent()
        .get(&DataKey::Verifiers(wasm_hash.clone()))
        .unwrap_or_else(|| Vec::new(env))
}

#[contractimpl]
impl AttestationRegistry {
    /// Publish (or replace) `verifier`'s attestation for `wasm_hash`.
    pub fn attest(
        env: Env,
        verifier: Address,
        wasm_hash: BytesN<32>,
        evidence: Evidence,
    ) -> Result<(), Error> {
        verifier.require_auth();
        if evidence.bldimg.len() == 0 {
            return Err(Error::MissingBuildImage);
        }

        let list_key = DataKey::Verifiers(wasm_hash.clone());
        let mut list = verifier_list(&env, &wasm_hash);
        if !list.contains(&verifier) {
            if list.len() >= MAX_VERIFIERS {
                return Err(Error::TooManyVerifiers);
            }
            list.push_back(verifier.clone());
            env.storage().persistent().set(&list_key, &list);
        }
        bump(&env, &list_key);

        let verdict = evidence.verdict;
        let key = DataKey::Attestation(wasm_hash.clone(), verifier.clone());
        let attestation = Attestation {
            verifier: verifier.clone(),
            wasm_hash: wasm_hash.clone(),
            evidence,
            ledger: env.ledger().sequence(),
            timestamp: env.ledger().timestamp(),
        };
        env.storage().persistent().set(&key, &attestation);
        bump(&env, &key);

        Attested {
            wasm_hash,
            verifier,
            verdict,
        }
        .publish(&env);
        Ok(())
    }

    /// Withdraw `verifier`'s attestation for `wasm_hash`.
    pub fn revoke(env: Env, verifier: Address, wasm_hash: BytesN<32>) -> Result<(), Error> {
        verifier.require_auth();
        let key = DataKey::Attestation(wasm_hash.clone(), verifier.clone());
        if !env.storage().persistent().has(&key) {
            return Err(Error::NotFound);
        }
        env.storage().persistent().remove(&key);

        let list_key = DataKey::Verifiers(wasm_hash.clone());
        let mut list = verifier_list(&env, &wasm_hash);
        if let Some(i) = list.first_index_of(&verifier) {
            list.remove(i);
        }
        if list.is_empty() {
            env.storage().persistent().remove(&list_key);
        } else {
            env.storage().persistent().set(&list_key, &list);
            bump(&env, &list_key);
        }

        Revoked {
            wasm_hash,
            verifier,
        }
        .publish(&env);
        Ok(())
    }

    pub fn get(env: Env, wasm_hash: BytesN<32>, verifier: Address) -> Option<Attestation> {
        env.storage()
            .persistent()
            .get(&DataKey::Attestation(wasm_hash, verifier))
    }

    pub fn verifiers(env: Env, wasm_hash: BytesN<32>) -> Vec<Address> {
        verifier_list(&env, &wasm_hash)
    }

    pub fn attestations(env: Env, wasm_hash: BytesN<32>) -> Vec<Attestation> {
        let mut out = Vec::new(&env);
        for v in verifier_list(&env, &wasm_hash).iter() {
            if let Some(a) = Self::get(env.clone(), wasm_hash.clone(), v) {
                out.push_back(a);
            }
        }
        out
    }

    /// `true` when at least `threshold` of `trusted` attested `Verified` for `wasm_hash`
    /// and **no** trusted verifier attested `Mismatch`.
    pub fn is_verified(
        env: Env,
        wasm_hash: BytesN<32>,
        trusted: Vec<Address>,
        threshold: u32,
    ) -> Result<bool, Error> {
        if threshold == 0 || threshold > trusted.len() {
            return Err(Error::InvalidThreshold);
        }
        let mut verified = 0u32;
        for v in trusted.iter() {
            match Self::get(env.clone(), wasm_hash.clone(), v) {
                Some(a) if a.evidence.verdict == Verdict::Mismatch => return Ok(false),
                Some(_) => verified += 1,
                None => {}
            }
        }
        Ok(verified >= threshold)
    }
}

#[cfg(test)]
mod test;
