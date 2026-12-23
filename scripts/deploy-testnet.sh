#!/usr/bin/env bash
# Deploy the AttestationRegistry to testnet and print the env lines to add to .env.
# Usage: scripts/deploy-testnet.sh [path/to/attestation_registry.wasm]
# Prefer a wasm from `provenance build` so the registry itself is verifiable (dogfooding).
set -euo pipefail
WASM="${1:-dist/attestation_registry.wasm}"
KEY="${PROVENANCE_KEY_NAME:-provenance}"

command -v stellar >/dev/null || { echo "install stellar CLI 30.0.1 first"; exit 1; }
[ -f "$WASM" ] || { echo "missing $WASM (run: npm --prefix cli run provenance -- build --image \$PROVENANCE_IMAGE --package attestation-registry)"; exit 1; }

stellar keys address "$KEY" >/dev/null 2>&1 || stellar keys generate "$KEY" --network testnet --fund
ID=$(stellar contract deploy --wasm "$WASM" --source "$KEY" --network testnet --alias provenance-registry)

echo
echo "Registry deployed: $ID"
echo "Add to .env:"
echo "PROVENANCE_REGISTRY_ID=$ID"
echo "PROVENANCE_SECRET=<run: stellar keys show $KEY>"
echo "PROVENANCE_TRUSTED=$(stellar keys address "$KEY")"
