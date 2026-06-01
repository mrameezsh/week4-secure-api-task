const fs = require("fs");
const path = require("path");
const env = require("../config/env");

function ensureLogFileExists() {
  const logDir = path.dirname(env.authLogPath);
  fs.mkdirSync(logDir, { recursive: true });

  if (!fs.existsSync(env.authLogPath)) {
    fs.writeFileSync(env.authLogPath, "", { flag: "w" });
  }
}

function getClientIp(req) {
  const forwardedFor = req.headers["x-forwarded-for"];

  if (forwardedFor) {
    return String(forwardedFor).split(",")[0].trim();
  }

  return req.ip || req.socket.remoteAddress || "unknown";
}

function sanitizeForLog(value) {
  return String(value || "unknown")
    .replace(/[\n\r\t]/g, "_")
    .replace(/\s+/g, "_")
    .slice(0, 120);
}

function logFailedLogin(req, email, reason = "invalid_credentials") {
  ensureLogFileExists();

  const timestamp = new Date().toISOString();
  const ip = sanitizeForLog(getClientIp(req));
  const safeEmail = sanitizeForLog(email);
  const safeReason = sanitizeForLog(reason);

  // Format intentionally designed for Fail2Ban regex matching.
  const line = `${timestamp} FAILED_LOGIN ip=${ip} email=${safeEmail} reason=${safeReason}\n`;

  fs.appendFileSync(env.authLogPath, line, { encoding: "utf8" });
}

module.exports = {
  logFailedLogin,
  ensureLogFileExists,
};
