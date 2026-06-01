#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost:5000}"
API_KEY="${API_KEY:-test-api-key-123}"

echo "[1] Health check"
curl -i "$BASE_URL/health"

echo ""
echo "[2] Protected endpoint without API key - should return 401"
curl -i "$BASE_URL/api/profile"

echo ""
echo "[3] Protected endpoint with API key - should return 200"
curl -i -H "x-api-key: $API_KEY" "$BASE_URL/api/profile"

echo ""
echo "[4] Security headers"
curl -I "$BASE_URL/health"

echo ""
echo "[5] CORS allowed origin"
curl -i "$BASE_URL/api/profile" \
  -H "Origin: http://localhost:3000" \
  -H "x-api-key: $API_KEY"

echo ""
echo "[6] CORS blocked origin - should return 403"
curl -i "$BASE_URL/api/profile" \
  -H "Origin: http://evil.example" \
  -H "x-api-key: $API_KEY"
