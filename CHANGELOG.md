# Changelog

All notable changes to this project are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- **Repo:** Cargo workspace (soroban-sdk 30), release profile for small WASM, MIT license, `.gitignore`.
- **Registry contract** (`contracts/attestation-registry`):
  - `attest`, `revoke`, `get`, `verifiers` and `attestations`, keyed by WASM hash.
  - `is_verified(hash, trusted, threshold)`: counts trusted verifiers, and one trusted
    mismatch vetoes.
  - `Attested` and `Revoked` events, a limit of 32 verifiers per hash, and a TTL bump on every write.
  - 7 unit tests.
- **Demo contract** (`examples/hello`): a small target for the honest and tampered build demo.
- **CLI** (`cli/`, TypeScript run directly by Node 22.18+):
  - WASM `contractmetav0` reader and writer.
  - SEP-58 recipe parsing and checks (pinned image digest, image allow-list, `--locked`).
  - `inspect`: hash and build metadata of a deployed contract.
  - `build`: verifiable build from a `git archive` inside a digest-pinned image.
  - `verify`: rebuild, byte-compare and optionally `--attest` the verdict on-chain.
  - `status`: verdict from attestations under a trust policy (same rule as the contract).
  - `serve`: look-up page, `/api/status/:id` JSON and `/badge/:id.svg`.
  - 9 unit tests and a strict typecheck.
- **Web:** look-up page (`web/index.html`) with deep links (`?c=<contract id>`).
- **Scripts:** `scripts/deploy-testnet.sh` and `.env.example`.
- **CI:** GitHub Actions running `cargo test` and the CLI typecheck and tests.
- **Docs:** README, AGENTS.md, PLAN.md and HACKATHON.md (hackathon brief and gap analysis).
- **CLI:** `build` rejects multi-arch image digests (SEP-58 needs a single-arch image).
- **Docs:** reproducibility results: identical hashes from two builds, and tampered wasm detected.
- **Scripts:** `scripts/tampered-demo.ts` builds an honest and a tampered `hello` that claim the same source.
- **Testnet:** registry deployed and verified against its own source; honest `hello` attested Verified, tampered `hello` attested Mismatch.
- **Web:** redesigned look-up page with an animated verdict stamp, sample contracts and a mobile layout; the status API now returns the trusted verifier list.
- **Vercel:** functions for the status API and badges, rewrites for the page and badge URLs, and a `.vercelignore` that keeps `.env` local.

### Changed

- **Registry:** redeployed to testnet as `CAPVMXDV…6IPJ` from commit `17f9070`. Its `source_uri` points to the `registry-v1` GitHub release, so `verify` needs no `--source`. Both `hello` verdicts were attested again on it.
- **Web:** the "registry itself" sample opens the new registry.
- **Config:** `.env.example` points at the live testnet registry, demo verifier and build image, so a fresh clone works after `cp .env.example .env`.
- **README:** setup copies `.env` to the repo root, matching where the CLI looks.

### Fixed

- **README:** image pinning steps now give the single-arch linux/amd64 digest instead of the multi-arch index.
- **CLI:** `verify --attest` retries network errors with backoff, prints the verdict first and no longer needs `--evidence-uri`.
- **CLI:** `.env` is also read from the repo root, so `npm --prefix cli` commands find it.
