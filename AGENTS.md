# AGENTS.md

Instructions for humans and AI agents who build, run or judge this repo.

## How to run

```bash
# tests: no network, no Docker
cargo test
(cd cli && npm ci && npm test && npm run typecheck)

# demo (testnet): inspect a contract's SEP-58 metadata
npm --prefix cli run provenance -- inspect <CONTRACT_ID>

# demo (testnet; `cp .env.example .env` is enough): verdict + attestations
npm --prefix cli run provenance -- status <CONTRACT_ID>
npm --prefix cli run serve   # http://localhost:8787/?c=<CONTRACT_ID>
```

## Environment
See `.env.example`. **Never commit `.env` or secrets.** `PROVENANCE_SECRET` must be a
testnet key.

## Conventions
- Contract: `contracts/attestation-registry`, soroban-sdk 30. Keep `cargo test` green.
- CLI: TypeScript run directly by Node (type stripping). Use only erasable syntax (no enums
  or namespaces) and import local files with a `.ts` extension.
- SEP-58 logic lives in `cli/src/sep58.ts`. Keep it spec-faithful (Draft v0.6.0).
- Status rule must match the contract's `is_verified` (`cli/src/status.ts`).
