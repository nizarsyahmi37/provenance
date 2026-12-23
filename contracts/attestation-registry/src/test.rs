use super::*;
use soroban_sdk::{testutils::Address as _, vec, Address, BytesN, Env, String};

fn setup() -> (Env, AttestationRegistryClient<'static>) {
    let env = Env::default();
    env.mock_all_auths();
    let id = env.register(AttestationRegistry, ());
    let client = AttestationRegistryClient::new(&env, &id);
    (env, client)
}

fn evidence(env: &Env, verdict: Verdict) -> Evidence {
    Evidence {
        verdict,
        source_sha256: BytesN::from_array(env, &[7; 32]),
        source_uri: String::from_str(env, "https://example.com/src.tar.gz"),
        bldimg: String::from_str(
            env,
            "docker.io/stellar/stellar-cli@sha256:0000000000000000000000000000000000000000000000000000000000000000",
        ),
        evidence_uri: String::from_str(env, ""),
    }
}

fn hash(env: &Env, b: u8) -> BytesN<32> {
    BytesN::from_array(env, &[b; 32])
}

#[test]
fn attest_and_read_back() {
    let (env, c) = setup();
    let v = Address::generate(&env);
    let h = hash(&env, 1);

    c.attest(&v, &h, &evidence(&env, Verdict::Verified));
    // The verifier's signature was required (auths() reflects the last invocation).
    assert_eq!(env.auths()[0].0, v);

    let a = c.get(&h, &v).unwrap();
    assert_eq!(a.verifier, v);
    assert_eq!(a.evidence.verdict, Verdict::Verified);
    assert_eq!(c.verifiers(&h), vec![&env, v.clone()]);
    assert_eq!(c.attestations(&h).len(), 1);
}

#[test]
fn re_attest_replaces_without_duplicating() {
    let (env, c) = setup();
    let v = Address::generate(&env);
    let h = hash(&env, 1);
    c.attest(&v, &h, &evidence(&env, Verdict::Verified));
    c.attest(&v, &h, &evidence(&env, Verdict::Mismatch));
    assert_eq!(c.verifiers(&h).len(), 1);
    assert_eq!(c.get(&h, &v).unwrap().evidence.verdict, Verdict::Mismatch);
}

#[test]
fn threshold_and_mismatch_veto() {
    let (env, c) = setup();
    let (a, b, m) = (
        Address::generate(&env),
        Address::generate(&env),
        Address::generate(&env),
    );
    let h = hash(&env, 2);
    c.attest(&a, &h, &evidence(&env, Verdict::Verified));
    c.attest(&b, &h, &evidence(&env, Verdict::Verified));

    let trusted = vec![&env, a.clone(), b.clone(), m.clone()];
    assert!(c.is_verified(&h, &trusted, &2));
    assert!(!c.is_verified(&h, &trusted, &3));

    // One trusted mismatch vetoes everything.
    c.attest(&m, &h, &evidence(&env, Verdict::Mismatch));
    assert!(!c.is_verified(&h, &trusted, &1));

    // Untrusted verifiers don't count.
    let outsider = vec![&env, Address::generate(&env)];
    assert!(!c.is_verified(&h, &outsider, &1));
}

#[test]
fn invalid_threshold() {
    let (env, c) = setup();
    let h = hash(&env, 3);
    let trusted = vec![&env, Address::generate(&env)];
    assert_eq!(
        c.try_is_verified(&h, &trusted, &0),
        Err(Ok(Error::InvalidThreshold))
    );
    assert_eq!(
        c.try_is_verified(&h, &trusted, &2),
        Err(Ok(Error::InvalidThreshold))
    );
}

#[test]
fn revoke_removes() {
    let (env, c) = setup();
    let v = Address::generate(&env);
    let h = hash(&env, 4);
    c.attest(&v, &h, &evidence(&env, Verdict::Verified));
    c.revoke(&v, &h);
    assert!(c.get(&h, &v).is_none());
    assert_eq!(c.verifiers(&h).len(), 0);
    assert_eq!(c.try_revoke(&v, &h), Err(Ok(Error::NotFound)));
}

#[test]
fn requires_build_image() {
    let (env, c) = setup();
    let mut e = evidence(&env, Verdict::Verified);
    e.bldimg = String::from_str(&env, "");
    assert_eq!(
        c.try_attest(&Address::generate(&env), &hash(&env, 5), &e),
        Err(Ok(Error::MissingBuildImage))
    );
}

#[test]
fn caps_verifiers_per_hash() {
    let (env, c) = setup();
    let h = hash(&env, 6);
    for _ in 0..MAX_VERIFIERS {
        c.attest(&Address::generate(&env), &h, &evidence(&env, Verdict::Verified));
    }
    assert_eq!(
        c.try_attest(&Address::generate(&env), &h, &evidence(&env, Verdict::Verified)),
        Err(Ok(Error::TooManyVerifiers))
    );
}
