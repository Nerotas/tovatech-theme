#!/usr/bin/env bash
set -euo pipefail

# Update all products in the P-line category to use the product-pline template.
# Requirements: curl, jq. Assumes secrets.stencil.json is present in repo root.

STORE_HASH="ladgb845w3"
API_BASE="https://api.bigcommerce.com/stores/${STORE_HASH}/v3"
TOKEN=$(jq -r '.accessToken' "$(dirname "$0")/../secrets.stencil.json")
CATEGORY_ID=40                     # Elmasonic P
LAYOUT_FILE="pages/product-pline"
LIMIT=250

if [[ -z "$TOKEN" || "$TOKEN" == "null" ]]; then
  echo "Error: accessToken not found in secrets.stencil.json" >&2
  exit 1
fi

# Fetch product IDs in the P-line category
IDS=$(curl -s "${API_BASE}/catalog/products?categories:in=${CATEGORY_ID}&limit=${LIMIT}" \
  -H "X-Auth-Token: ${TOKEN}" -H "Accept: application/json" |
  jq -r '.data[].id')

if [[ -z "$IDS" ]]; then
  echo "No products found in category ${CATEGORY_ID}" >&2
  exit 0
fi

echo "Updating layout_file to ${LAYOUT_FILE} for products: ${IDS}" >&2
for ID in $IDS; do
  curl -s -X PUT "${API_BASE}/catalog/products/${ID}" \
    -H "X-Auth-Token: ${TOKEN}" \
    -H "Content-Type: application/json" \
    -d "{\"layout_file\":\"${LAYOUT_FILE}\"}" > /dev/null
  echo "Updated product ${ID}" >&2
  # Avoid hammering the API
  sleep 0.2
done

echo "Done." >&2
