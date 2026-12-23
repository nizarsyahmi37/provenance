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
| AttestationRegistry contract | ✅ implemented, 7 unit tests passing · ✅ deployed to testnet |
| SEP-58 metadata reader / recipe validator | ✅ implemented + tested |
| `inspect`, `status`, `serve` (API, badge, page) | ✅ all run against the testnet registry (verified, mismatch and unknown contracts) |
| `build` / `verify` (Docker rebuild) | ✅ run end-to-end (see [Reproducibility](#reproducibility)), including against the deployed registry |
| Testnet contract IDs / tx hashes | ✅ registry deployed and verified itself (see [Deployments](#deployments-testnet)) |
| Tampered-contract demo | ✅ on testnet: honest `hello` verified, tampered `hello` mismatch (see [demo](#tampered-contract-demo)) |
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

Live look-up page: **https://provenance-pi-one.vercel.app** (try the honest and tampered
`hello` contracts from the page).

| What | Value |
|---|---|
| AttestationRegistry | [`CAHD4HIB7G5ETS2KCECCPQTRD5446KCCICL7LQNLG7IOXF6IPFV7TBS5`](https://stellar.expert/explorer/testnet/contract/CAHD4HIB7G5ETS2KCECCPQTRD5446KCCICL7LQNLG7IOXF6IPFV7TBS5) |
| WASM hash | `07351dfa430e0a8566a70adc0187a562aea639b1eecb7a7a752dab322db795f9` (built with `provenance build` from commit `5239f27`) |
| Upload tx | [`7690e5b8…f17d`](https://stellar.expert/explorer/testnet/tx/7690e5b86901d56a909943497b7811ebb13be413be7353442eb3773d741ef17d) |
| Deploy tx | [`5c238e60…efd6`](https://stellar.expert/explorer/testnet/tx/5c238e60d420e34ee60e6df910003954c0c9e53614caad9ed718bc59cc0befd6) |
| Attest tx (Verified, registry dogfood) | [`b236aab5…e278`](https://stellar.expert/explorer/testnet/tx/b236aab54c93c34e64a217817f8a9e1e4e355cbcfe6000c6d67ebe797867e278) by verifier `GDMPWWPQ…QIXH` |
| `hello` honest | [`CBF4GGW7…CWH2`](https://stellar.expert/explorer/testnet/contract/CBF4GGW7NA24E2WAABOFIN2DWELL7DBUITYBTP52MXLCMAFBWKFHCWH2) · wasm `7c3a6818…e001` · `greeting()` returns `Hello` |
| `hello` tampered | [`CCMPBVT3…Z3AM`](https://stellar.expert/explorer/testnet/contract/CCMPBVT3ZCR53G5GSE2Z4NY3WKUBSOVGVUNEI22TZ6HAPLG6463JZ3AM) · wasm `a1d4d946…e01c` · `greeting()` returns `Pwned` |
| Attest tx (Verified, honest `hello`) | [`62f99bdf…e454`](https://stellar.expert/explorer/testnet/tx/62f99bdfabd8b11b78cf57b76098d8bd63289860c8fe46d05be61d3cb0f3e454) |
| Attest tx (Mismatch, tampered `hello`) | [`d7f12527…2ed7`](https://stellar.expert/explorer/testnet/tx/d7f1252764efb1f8f1fb04f4768394522fdafb2ba5255bbace26c3bb6af72ed7) |

### Tampered-contract demo
Both `hello` contracts carry the **same SEP-58 metadata** and claim the same source
(`source_sha256 addf1e82…1803`), but the tampered one was built from a copy with one line
changed (`"Hello"` → `"Pwned"`).

Anyone can check the deployed pair. Recreate the claimed source archive from git; it hashes to
`addf1e82…1803`:
```bash
git -c tar.tar.gz.command="gzip -cn" archive --format=tar.gz \
  --prefix=stellar-50329540bae8/ -o hello-src.tar.gz 50329540bae8
npm --prefix cli run provenance -- verify CBF4GGW7NA24E2WAABOFIN2DWELL7DBUITYBTP52MXLCMAFBWKFHCWH2 --source ../hello-src.tar.gz   # VERIFIED
npm --prefix cli run provenance -- verify CCMPBVT3ZCR53G5GSE2Z4NY3WKUBSOVGVUNEI22TZ6HAPLG6463JZ3AM --source ../hello-src.tar.gz   # MISMATCH, exit 2
```
To make a fresh pair yourself, run `node scripts/tampered-demo.ts` (it builds both wasms and
prints the deploy and verify steps).

Metadata alone can't tell them apart; only a rebuild can.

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
