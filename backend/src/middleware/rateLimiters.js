const rateLimit = require("express-rate-limit");
const env = require("../config/env");

function minutesToMs(minutes) {
  return minutes * 60 * 1000;
}

const generalLimiter = rateLimit({
  windowMs: minutesToMs(env.generalRateLimitWindowMinutes),
  limit: env.generalRateLimitMax,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many requests. Please try again later.",
  },
});

const loginLimiter = rateLimit({
  windowMs: minutesToMs(env.loginRateLimitWindowMinutes),
  limit: env.loginRateLimitMax,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    error: "Too many failed login attempts. Try again later.",
  },
});

const protectedApiLimiter = rateLimit({
  windowMs: minutesToMs(env.protectedApiRateLimitWindowMinutes),
  limit: env.protectedApiRateLimitMax,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: "Protected API rate limit exceeded.",
  },
});

module.exports = {
  generalLimiter,
  loginLimiter,
  protectedApiLimiter,
};
