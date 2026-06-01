#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost:5000}"

echo "Sending 7 failed login attempts to test login limiter and auth.log..."

for i in {1..7}; do
  echo "Attempt $i"
  curl -s -i -X POST "$BASE_URL/auth/login" \
    -H "Content-Type: application/json" \
    -d "{\"email\":\"attacker$i@example.com\",\"password\":\"wrong-password\"}" | head -n 12
  echo "---"
done

echo "Check backend/logs/auth.log or /var/log/week4-secure-api/auth.log"
