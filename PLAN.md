# Provenance: build plan

**One-liner:** an on-chain registry of reproducible-build verifications for Soroban contracts.
Anyone can re-run a SEP-58 rebuild, publish the result on Stellar, and show a badge. Wallets,
dApps and other contracts can check "is this code really built from that source?" before
they trust it.

Hackathon: Stellar Hacks: Full Orbit. **Deadline Dec 29, 2026, 20:00 UTC.** See
[HACKATHON.md](HACKATHON.md) for rules and judging.

---

## 1. What already exists, and where Provenance fits

This was researched on Dec 23. Judges score originality against existing work, so the README
must be upfront about it.

| Existing piece | What it does | What it doesn't do |
|---|---|---|
| **SEP-58** (Draft v0.6.0) | Defines `contractmetav0` keys (`bldimg`, `bldopt`, `bldarg`, `source_sha256`, `source_uri`) so a deployed WASM can be **rebuilt in a digest-pinned image and byte-compared** | No place to *publish* or *share* verification results |
| **SEP-55** (Draft) | GitHub artifact attestations (`source_repo`, `home_domain` meta) | Proves a CI run produced the hash. Doesn't rebuild; trust is in GitHub |
| **Colibri `@colibri/build-verification`** (JSR, Deno) | A SEP-58 verifier library and CLI (strict and out-of-band modes) | Explicitly **doesn't publish attestations or run a registry** |
| stellar-cli PR #2585 / #2709 (`--verifiable`) | Producer-side verifiable builds | Not released yet; the verify command PRs were closed |
| Stellar Expert / Lab | Shows SEP-55 source links | One centralized view, which can't be queried on-chain |

**Gap Provenance fills:** a **permissionless, multi-verifier attestation registry on Stellar**,
plus the tooling around it:
1. `provenance build`: produces SEP-58 metadata today, without waiting for `--verifiable` to ship.
2. `provenance verify`: SEP-58 strict rebuild, then **attests the verdict on-chain**.
3. The **AttestationRegistry** Soroban contract, keyed by WASM hash. Many verifiers can attest,
   and **consumers choose which verifiers they trust and a threshold**. A trusted *mismatch*
   overrides any number of verified results, so disagreements surface instead of being averaged
   away.
4. A **look-up page, JSON API and SVG badge** for READMEs, dApps and wallets.
5. Dogfooding: Provenance verifies its own registry contract.

Out of scope: claiming code is *safe*. A reproduced build proves where the bytes came from,
not that the code is correct.

---

## 2. Architecture

```
            ┌───────────── developer ─────────────┐
            │ provenance build  (SEP-58 meta)     │
            │   git archive → sha256 → docker     │
            └───────────────┬─────────────────────┘
                            │ deploy wasm (stellar CLI)
                            ▼
   Stellar testnet ── contract C… ── wasm hash H
                            │
            ┌───────────────┴──────── verifier ───────────┐
            │ provenance verify C…                         │
            │  1 fetch wasm (RPC) → H, read contractmetav0 │
            │  2 fetch source (source_uri) → sha256 check  │
            │  3 docker run bldimg (pinned) → rebuild      │
            │  4 compare sha256 → Verified / Mismatch      │
            │  5 --attest → AttestationRegistry.attest()   │
            └───────────────┬─────────────────────────────┘
                            ▼
              AttestationRegistry (Soroban)
              (H, verifier) → Attestation
                            │
     ┌──────────────────────┼───────────────────────┐
     ▼                      ▼                       ▼
 provenance status    provenance serve        other contracts / wallets
 (CLI)                /api /badge / web       is_verified(H, trusted, k)
```

### Contract: `AttestationRegistry`
| Function | Purpose |
|---|---|
| `attest(verifier, wasm_hash, evidence)` | `verifier.require_auth()`; stores or overwrites that verifier's attestation for the hash; emits `attested` |
| `revoke(verifier, wasm_hash)` | Removes that verifier's attestation; emits `revoked` |
| `get(wasm_hash, verifier)` | `Option<Attestation>` |
| `attestations(wasm_hash)` | All attestations for a hash |
| `verifiers(wasm_hash)` | Addresses that attested |
| `is_verified(wasm_hash, trusted, threshold)` | `true` if at least `threshold` trusted verifiers say Verified **and none of them** say Mismatch |

`Evidence = { verdict, source_sha256, source_uri, bldimg, evidence_uri }`. Storage is persistent,
with TTL extended on write. There's a cap of 32 verifiers per hash.

Entries are keyed by **WASM hash, not contract ID**, because contracts can be upgraded. The
CLI and API resolve contract ID → current WASM hash through RPC.

### CLI (`cli/`, TypeScript, Node ≥ 22.18, `@stellar/stellar-sdk`)
| Command | Status in scaffold |
|---|---|
| `provenance inspect <C…> \| --wasm f` | ✅ implemented (hash + SEP-58 meta + recipe check) |
| `provenance build --package p` | ✅ implemented (git archive → sha256 → docker → `dist/`) |
| `provenance verify <C…> [--source f] [--attest]` | ✅ implemented (needs Docker; untested end-to-end) |
| `provenance status <C…>` | ✅ implemented (needs deployed registry) |
| `provenance serve` | ✅ implemented (API + badge + web page) |

---

## 3. Day-by-day

| Day | Goal | Done when |
|---|---|---|
| **Dec 23** | Scaffold ✅ · install `stellar` CLI 30.0.1 + `wasm32v1-none` · pin `stellar/stellar-cli` image digest · **reproducibility spike**: `provenance build` twice gives the same hash | Two identical hashes recorded in README |
| **Dec 24** | Registry contract tests green → build verifiably → deploy to testnet → `PROVENANCE_REGISTRY_ID` set | Contract ID + deploy tx hash in README |
| **Dec 25** | `provenance verify` end-to-end against the deployed registry (dogfood) and `examples/hello`, then `--attest` | Attest tx hash in README |
| **Dec 26** | **Tampered demo**: deploy a `hello` built from a modified tree but with the *original* meta → `Mismatch` attested. `serve`: page + badge | Both verdicts visible on the page |
| **Dec 27** | Stretch (pick one): GitHub Action wrapper · second independent verifier key + threshold demo · Stellar Registry name lookup | — |
| **Dec 28** | README judge path, "what's mocked", demo video (optional), CI green | Fresh clone → one command works |
| **Dec 29** | Buffer. **Submit BUIDL before 20:00 UTC** | Submitted |

---

## 4. Risks and mitigations

| Risk | Mitigation |
|---|---|
| **Builds not reproducible across CPU architectures** (Apple Silicon arm64 vs linux/amd64) | `bldimg` must be a single-arch digest. Run Docker with `--platform linux/amd64` (slower under emulation) and document it |
| Image runs as uid 1000 but the mounted tree is owned by another uid (seen in PR #2585 CI) | `PROVENANCE_DOCKER_USER` option; extract the source into a world-readable temp dir |
| `stellar contract build` meta ordering affects bytes | Replay non-generated meta **in original order** (implemented) |
| No released `--verifiable` in CLI 30.0.1 | `provenance build` produces SEP-58 meta itself |
| `source_uri` hosting | Use a GitHub release asset (or a raw URL from the repo) of the `git archive` tarball |
| Registry integration unknown | Stretch only; the core works without it |
| Scope creep | Agent, x402 and cross-chain ideas were cut on purpose (see HACKATHON.md §15) |

---

## 5. How this maps to the judging criteria

| Criterion | Evidence for judges |
|---|---|
| Working product (30) | `npm run provenance -- verify <C…>` → Verified on the dogfooded registry; Mismatch on the tampered contract; tx hashes linked |
| Innovation (25) | First on-chain, multi-verifier SEP-58 attestation registry; prior art credited openly |
| Market fit (25) | Wallets/dApps (badge, API), auditors (evidence), contracts (`is_verified`), Registry/explorers |
| Code quality (20) | Rust unit tests, TS tests, CI, typed, small modules, honest README |

## 6. Submission checklist
- [ ] Public repo, MIT
- [ ] README: what / who / how to run / **what's unfinished or mocked**
- [ ] AGENTS.md "How to run" with one demo command
- [ ] Registry contract ID, attest tx hashes (Verified and Mismatch)
- [ ] All work committed Dec 14–29
- [ ] BUIDL on DoraHacks before **Dec 29, 20:00 UTC**
