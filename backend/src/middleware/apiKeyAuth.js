const crypto = require("crypto");
const env = require("../config/env");

function safeEqual(a, b) {
  const aBuffer = Buffer.from(String(a));
  const bBuffer = Buffer.from(String(b));

  if (aBuffer.length !== bBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(aBuffer, bBuffer);
}

function requireApiKey(req, res, next) {
  const providedKey = req.header("x-api-key");

  if (!providedKey) {
    return res.status(401).json({
      success: false,
      error: "Missing API key. Send x-api-key header.",
    });
  }

  const isValid = env.apiKeys.some((key) => safeEqual(providedKey, key));

  if (!isValid) {
    return res.status(401).json({
      success: false,
      error: "Invalid API key.",
    });
  }

  return next();
}

module.exports = requireApiKey;
