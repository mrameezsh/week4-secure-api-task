# Week 4 Run Commands

## 1. Start Project

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

## 2. Health Check

```bash
curl http://localhost:5000/health
```

## 3. Test Protected API Without API Key

```bash
curl -i http://localhost:5000/api/profile
```

Expected:

```txt
401 Unauthorized
```

## 4. Test Protected API With API Key

```bash
curl -i -H "x-api-key: test-api-key-123" http://localhost:5000/api/profile
```

Expected:

```txt
200 OK
```

## 5. Test Security Headers

```bash
curl -I http://localhost:5000/health
```

Look for headers like:

```txt
Content-Security-Policy
Strict-Transport-Security
X-Content-Type-Options
Referrer-Policy
```

## 6. Test CORS Allowed Origin

```bash
curl -i http://localhost:5000/api/profile \
  -H "Origin: http://localhost:3000" \
  -H "x-api-key: test-api-key-123"
```

## 7. Test CORS Blocked Origin

```bash
curl -i http://localhost:5000/api/profile \
  -H "Origin: http://evil.example" \
  -H "x-api-key: test-api-key-123"
```

Expected: request should be blocked or should not include allowed CORS headers.

## 8. Test Failed Login Logging

```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"wrong@example.com","password":"wrong"}'
```

Check log:

```bash
cat backend/logs/auth.log
```

## 9. Test Login Rate Limit

```bash
bash scripts/brute-force-login-test.sh
```

Expected: after 5 failed attempts, server returns `429 Too Many Requests`.

## 10. Setup Fail2Ban on Linux

```bash
sudo mkdir -p /var/log/week4-secure-api
sudo touch /var/log/week4-secure-api/auth.log
sudo chown -R $USER:$USER /var/log/week4-secure-api
```

Update `.env`:

```env
AUTH_LOG_PATH=/var/log/week4-secure-api/auth.log
```

Copy Fail2Ban configs:

```bash
sudo cp docs/fail2ban/filter.d/week4-api-auth.conf /etc/fail2ban/filter.d/week4-api-auth.conf
sudo cp docs/fail2ban/jail.d/week4-api-auth.local /etc/fail2ban/jail.d/week4-api-auth.local
sudo systemctl restart fail2ban
```

Test regex:

```bash
sudo fail2ban-regex /var/log/week4-secure-api/auth.log /etc/fail2ban/filter.d/week4-api-auth.conf
```

Check jail:

```bash
sudo fail2ban-client status week4-api-auth
```
