const path = require("path");
require("dotenv").config();

function parseNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseCsv(value) {
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

const env = {
  port: parseNumber(process.env.PORT, 5000),
  nodeEnv: process.env.NODE_ENV || "development",
  allowedOrigins: parseCsv(process.env.CORS_ORIGIN),
  apiKeys: parseCsv(process.env.API_KEYS),
  authLogPath:
    process.env.AUTH_LOG_PATH || path.join(__dirname, "../../logs/auth.log"),
  demoLoginEmail: process.env.DEMO_LOGIN_EMAIL || "admin@example.com",
  demoLoginPassword: process.env.DEMO_LOGIN_PASSWORD || "StrongPassword123!",
  generalRateLimitWindowMinutes: parseNumber(
    process.env.GENERAL_RATE_LIMIT_WINDOW_MINUTES,
    15
  ),
  generalRateLimitMax: parseNumber(process.env.GENERAL_RATE_LIMIT_MAX, 100),
  loginRateLimitWindowMinutes: parseNumber(
    process.env.LOGIN_RATE_LIMIT_WINDOW_MINUTES,
    15
  ),
  loginRateLimitMax: parseNumber(process.env.LOGIN_RATE_LIMIT_MAX, 5),
  protectedApiRateLimitWindowMinutes: parseNumber(
    process.env.PROTECTED_API_RATE_LIMIT_WINDOW_MINUTES,
    10
  ),
  protectedApiRateLimitMax: parseNumber(
    process.env.PROTECTED_API_RATE_LIMIT_MAX,
    60
  ),
};

module.exports = env;
