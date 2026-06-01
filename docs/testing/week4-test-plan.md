# Week 4 Test Plan

## Objective

Verify that the API has implemented advanced threat detection and web security enhancements.

## Test Cases

| Test ID | Control | Command/Tool | Expected Result |
|---|---|---|---|
| W4-01 | Health endpoint | `curl /health` | API responds with status 200 |
| W4-02 | API key auth missing | `curl /api/profile` | 401 Unauthorized |
| W4-03 | API key auth valid | `curl -H "x-api-key: test-api-key-123" /api/profile` | 200 OK |
| W4-04 | Login failed logging | invalid `/auth/login` request | `FAILED_LOGIN` written to log |
| W4-05 | Login rate limit | 6 invalid logins | 429 Too Many Requests after limit |
| W4-06 | CORS allowed origin | Origin `http://localhost:3000` | Request allowed |
| W4-07 | CORS blocked origin | Origin `http://evil.example` | 403 blocked |
| W4-08 | Security headers | `curl -I /health` | CSP and HSTS headers visible |
| W4-09 | Fail2Ban regex | `fail2ban-regex` | Log entries matched |
| W4-10 | Fail2Ban jail | `fail2ban-client status` | Jail enabled |

## Evidence to Capture

Save screenshots or terminal outputs for:

1. Successful API startup.
2. 401 response without API key.
3. 200 response with API key.
4. Security headers visible.
5. Failed login log file.
6. Login rate limit 429 response.
7. Fail2Ban regex test.
8. Fail2Ban jail status.
