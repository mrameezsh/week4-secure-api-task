# Week 4 Deliverable Summary

## 1. Intrusion Detection & Monitoring

Implemented failed-login logging in the Node.js API.

Files:

```txt
backend/src/utils/authLogger.js
docs/fail2ban/filter.d/week4-api-auth.conf
docs/fail2ban/jail.d/week4-api-auth.local
```

Monitoring method:

- Every failed login writes a structured `FAILED_LOGIN` line.
- Fail2Ban filter detects repeated failed logins.
- Fail2Ban jail bans IPs after 5 failures within 10 minutes.
- Email alert action is configured through `action_mwl` if server mail is enabled.

## 2. API Security Hardening

Implemented:

- General API rate limiting.
- Strict login rate limiting.
- Protected API rate limiting.
- API key authentication using `x-api-key`.
- Restricted CORS origin list from `.env`.

Files:

```txt
backend/src/middleware/rateLimiters.js
backend/src/middleware/apiKeyAuth.js
backend/src/middleware/corsOptions.js
```

## 3. Security Headers & CSP Implementation

Implemented using Helmet:

- Content Security Policy.
- HSTS.
- Referrer Policy.
- Cross-Origin Resource Policy.
- Other secure default headers.

File:

```txt
backend/src/middleware/securityHeaders.js
```

## Final Week 4 Status

All required Week 4 deliverables are implemented and documented.
