# Week 4 — Advanced Threat Detection & Web Security Enhancements

This repository contains a complete Week 4 implementation for the Cybersecurity Interns task.

## Week 4 Goals Covered

- Real-time failed-login monitoring using application logs + Fail2Ban configuration.
- Alert/ban configuration for multiple failed login attempts.
- API rate limiting with `express-rate-limit`.
- Restricted CORS configuration.
- API key authentication for protected endpoints.
- Security headers using Helmet.
- Content Security Policy (CSP).
- HTTP Strict Transport Security (HSTS).
- Ready-to-submit README, run commands, and testing scripts.

## Project Structure

```txt
week4-secure-api-task/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── logs/
│   ├── .env.example
│   └── package.json
├── docs/
│   ├── fail2ban/
│   └── testing/
├── scripts/
├── postman/
├── .github/workflows/
└── RUN_COMMANDS.md
```

## Requirements

Install these before running:

- Node.js LTS
- npm
- Git
- Postman or curl
- Fail2Ban on Linux server/VM for monitoring tests

Optional but recommended:

- Docker
- VS Code
- Ubuntu VM/WSL/Kali for security testing

## Local Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Server will start on:

```txt
http://localhost:5000
```

## Environment Variables

See `backend/.env.example`.

Important variables:

```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://127.0.0.1:3000
API_KEYS=test-api-key-123,intern-week4-key-456
AUTH_LOG_PATH=./logs/auth.log
DEMO_LOGIN_EMAIL=admin@example.com
DEMO_LOGIN_PASSWORD=StrongPassword123!
```

For Fail2Ban on Linux server, set:

```env
AUTH_LOG_PATH=/var/log/week4-secure-api/auth.log
```

## API Endpoints

### Public health endpoint

```bash
curl http://localhost:5000/health
```

### Protected profile endpoint

Without API key:

```bash
curl http://localhost:5000/api/profile
```

Expected: `401 Unauthorized`

With API key:

```bash
curl -H "x-api-key: test-api-key-123" http://localhost:5000/api/profile
```

Expected: secure JSON response.

### Login endpoint with rate limiting + failed login logging

```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"wrong@example.com","password":"wrongpass"}'
```

Failed attempts are written to:

```txt
backend/logs/auth.log
```

or the path configured by `AUTH_LOG_PATH`.

## Security Features Implemented

### 1. Rate Limiting

Implemented in:

```txt
backend/src/middleware/rateLimiters.js
```

- General API limiter
- Strict login limiter
- Protected API limiter

### 2. CORS Restriction

Implemented in:

```txt
backend/src/middleware/corsOptions.js
```

Only origins listed in `CORS_ORIGIN` are allowed.

### 3. API Key Authentication

Implemented in:

```txt
backend/src/middleware/apiKeyAuth.js
```

Protected routes require:

```txt
x-api-key: your-api-key
```

### 4. CSP + HSTS + Security Headers

Implemented in:

```txt
backend/src/middleware/securityHeaders.js
```

Uses Helmet to configure:

- Content Security Policy
- HSTS
- X-Frame-Options through Helmet defaults
- X-Content-Type-Options through Helmet defaults
- Referrer-Policy
- noSniff and other recommended headers

### 5. Intrusion Detection / Monitoring

Application writes failed login attempts in Fail2Ban-readable format:

```txt
FAILED_LOGIN ip=<ip> email=<email> reason=invalid_credentials
```

Fail2Ban configuration files are included in:

```txt
docs/fail2ban/
```

## Fail2Ban Setup

See detailed guide:

```txt
docs/fail2ban/README.md
```

Quick install on Ubuntu:

```bash
sudo apt update
sudo apt install fail2ban -y
```

Copy config:

```bash
sudo cp docs/fail2ban/filter.d/week4-api-auth.conf /etc/fail2ban/filter.d/week4-api-auth.conf
sudo cp docs/fail2ban/jail.d/week4-api-auth.local /etc/fail2ban/jail.d/week4-api-auth.local
sudo systemctl restart fail2ban
```

Check status:

```bash
sudo fail2ban-client status week4-api-auth
```

## Testing

Run API tests:

```bash
bash scripts/curl-tests.sh
```

Run failed-login test:

```bash
bash scripts/brute-force-login-test.sh
```

## Submission Checklist

- [x] Secured API with rate limiting.
- [x] API key authentication implemented.
- [x] CORS restricted.
- [x] CSP implemented.
- [x] HSTS implemented.
- [x] Failed login logging implemented.
- [x] Fail2Ban filter and jail configs included.
- [x] README and run commands included.
- [x] GitHub workflow added.

## Notes

HSTS is meaningful only when the application is served over HTTPS. For local development it will still appear as a response header, but final deployment should use HTTPS through Nginx, a cloud platform, or a reverse proxy.
