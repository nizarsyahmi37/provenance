# Provenance

**Is this deployed Soroban contract really built from that source? Check on-chain.**

Provenance is an on-chain registry of **reproducible-build verifications** for Stellar smart
contracts, with the tools around it:

- **`provenance build`** builds your contract in a digest-pinned image and stamps the
  [SEP-58](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0058.md)
  build metadata, so anyone can rebuild it.
- **`provenance verify`** fetches a deployed contract, replays its SEP-58 recipe, byte-compares
  the result and **attests the verdict on Stellar**.
- The **AttestationRegistry** (Soroban) is a permissionless, multi-verifier registry keyed by
  WASM hash. Consumers choose **which verifiers they trust and a threshold**, and a trusted
  *mismatch* overrides any number of *verified* results.
- **`provenance serve`** provides a look-up page, a JSON API and an **SVG badge** for READMEs,
  dApps and wallets.

**Who it's for:** contract teams that want to prove what they deployed, auditors, wallets and
dApps showing users "verified source", and contracts that want to check code
(`is_verified`) before they trust it.

Built for **Stellar Hacks: Full Orbit** (Dec 14–29, 2026).

> A verified build proves the bytes came from the stated source. It doesn't prove the code
> is safe.

---

## Status: what works and what doesn't yet

Kept honest, as the hackathon asks.

| Piece | State |
|---|---|
| AttestationRegistry contract | ✅ implemented, 7 unit tests passing · ⏳ not yet deployed to testnet |
| SEP-58 metadata reader / recipe validator | ✅ implemented + tested |
| `inspect`, `status`, `serve` (API, badge, page) | ✅ implemented · ⏳ needs a deployed registry for live data |
| `build` / `verify` (Docker rebuild) | ✅ run end-to-end locally (see [Reproducibility](#reproducibility)) · ⏳ not yet against a deployed contract |
| Testnet contract IDs / tx hashes | ⏳ to be added below |
| Tampered-contract demo | ✅ local: one flipped byte gives `MISMATCH` · ⏳ on-chain demo planned |
| Stellar Registry name lookup, GitHub Action | 🧪 stretch |

See [PLAN.md](PLAN.md) for the day-by-day plan and risks.

---

## How to run

**Requirements:** Node ≥ 22.18, Rust (stable), Docker, and
[Stellar CLI](https://developers.stellar.org/docs/tools/cli) 30.0.1 (deploy only).

```bash
# 1. Tests (no network needed)
cargo test
cd cli && npm ci && npm test && cd ..

# 2. Configure
cp .env.example cli/.env          # fill in after deploying (step 4)

# 3. Inspect any contract's SEP-58 metadata (works without a registry)
npm --prefix cli run provenance -- inspect <CONTRACT_ID>
```

### Pin the build image
SEP-58 needs a **registry-qualified, single-arch, digest-pinned** image:
```bash
docker buildx imagetools inspect docker.io/stellar/stellar-cli:30.0.1
# use the digest listed under "Platform: linux/amd64", not the top-level index digest
```
The tag's top-level digest is a multi-arch *index* and is rejected by `build`. For 30.0.1 the
linux/amd64 image is:
```
docker.io/stellar/stellar-cli@sha256:889575d3764d55e3301bef4eefefe073105e8585eddad313027cb92074ec37bb
```

### Reproducibility
Spike run on Dec 23, 2026 (Apple Silicon host, `--platform linux/amd64`, image above,
toolchain `1.100.1`), building `examples/hello` from one commit:

| Check | Result |
|---|---|
| Source archive, build 1 and 2 | same `2223c13a…38ff` |
| `hello.wasm`, build 1 and 2 | same `84834d4f7d4991e7767273d1b44ae899a9b2cdf7f1cd7727a80922fd68cf55aa` |
| `verify` honest wasm | `VERIFIED` (exit 0) |
| `verify` wasm with one code byte flipped | `MISMATCH` (exit 2) |
| `verify` with a different source archive | rejected: `source_sha256` mismatch (exit 1) |

Each build took 4 to 10 minutes under amd64 emulation.

### 4. Build verifiably, deploy, verify, attest
```bash
# build the registry itself verifiably (from a clean commit)
npm --prefix cli run provenance -- build --image "$PROVENANCE_IMAGE" \
  --package attestation-registry --out ../dist \
  --source-uri https://github.com/<you>/provenance/releases/download/v0.1.0/<archive>.tar.gz

scripts/deploy-testnet.sh dist/attestation_registry.wasm   # prints .env lines

# dogfood: verify the registry contract and attest the result on-chain
npm --prefix cli run provenance -- verify "$PROVENANCE_REGISTRY_ID" --attest

# read it back / serve the page + badge
npm --prefix cli run provenance -- status "$PROVENANCE_REGISTRY_ID"
npm --prefix cli run serve          # http://localhost:8787/?c=<CONTRACT_ID>
```

Badge for a README:
```md
[![provenance](https://<host>/badge/<CONTRACT_ID>.svg)](https://<host>/?c=<CONTRACT_ID>)
```

`verify` exit codes: `0` verified · `2` mismatch · `3` not applicable (no SEP-58 metadata) · `1` error.

---

## Deployments (testnet)

| What | Value |
|---|---|
| AttestationRegistry | _TBD_ |
| Deploy tx | _TBD_ |
| Attest tx (Verified, registry dogfood) | _TBD_ |
| Attest tx (Mismatch, tampered `hello`) | _TBD_ |

---

## How it works

1. Read the WASM's `contractmetav0`: `bldimg`, `bldopt`, `bldarg`, `source_sha256`, `source_uri`.
2. Check that `bldimg` is digest-pinned and on the allowlist (default `docker.io/stellar/stellar-cli`).
3. Download the source archive and check it against `source_sha256`.
4. Resolve the image's toolchain (`rustup default`) and set `RUSTUP_TOOLCHAIN`.
5. `docker run <bldimg> contract build <bldopt…> --meta <every non-generated meta, same order>`.
6. Compare the SHA-256 of the rebuilt WASM with the deployed one → **Verified / Mismatch**.
7. `--attest` calls `attest(verifier, wasm_hash, evidence)` on the registry, signed by the verifier.

### Contract interface
```rust
attest(verifier: Address, wasm_hash: BytesN<32>, evidence: Evidence) -> Result<(), Error>
revoke(verifier: Address, wasm_hash: BytesN<32>) -> Result<(), Error>
get(wasm_hash, verifier) -> Option<Attestation>
attestations(wasm_hash) -> Vec<Attestation>
verifiers(wasm_hash) -> Vec<Address>
is_verified(wasm_hash, trusted: Vec<Address>, threshold: u32) -> Result<bool, Error>
```

## Prior art, and what's new here

- **SEP-58** defines the rebuild recipe. Provenance follows it and doesn't invent a new format.
- **SEP-55** uses GitHub artifact attestations, which put trust in GitHub CI rather than a rebuild.
- **[Colibri build-verification](https://jsr.io/@colibri/build-verification)** is a SEP-58
  verifier (Deno). It explicitly doesn't publish attestations or run a registry.
- Stellar CLI `--verifiable` builds are proposed (stellar-cli PRs #2585 and #2709) but not released.

**New in Provenance:** an **on-chain, permissionless, multi-verifier registry** of verification
results that wallets, explorers and *other contracts* can query, with a trust policy chosen by
the consumer and a mismatch veto. It also includes a producer tool that works today and a
badge, page and API.

## Repo layout
```
contracts/attestation-registry   Soroban registry contract + tests
examples/hello                   demo target (honest + tampered builds)
cli/                             TypeScript CLI + server (Node ≥ 22.18, no build step)
web/index.html                   look-up page served by `provenance serve`
scripts/deploy-testnet.sh        deploy the registry
```

MIT licensed.
