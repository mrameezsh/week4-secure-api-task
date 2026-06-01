const express = require("express");
const env = require("../config/env");
const { loginLimiter } = require("../middleware/rateLimiters");
const { logFailedLogin } = require("../utils/authLogger");

const router = express.Router();

router.post("/login", loginLimiter, (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    logFailedLogin(req, email || "missing_email", "missing_credentials");
    return res.status(400).json({
      success: false,
      error: "Email and password are required.",
    });
  }

  const validEmail = email === env.demoLoginEmail;
  const validPassword = password === env.demoLoginPassword;

  if (!validEmail || !validPassword) {
    logFailedLogin(req, email, "invalid_credentials");
    return res.status(401).json({
      success: false,
      error: "Invalid email or password.",
    });
  }

  return res.json({
    success: true,
    message: "Login successful. Demo session issued.",
    demoSession: {
      user: env.demoLoginEmail,
      role: "admin",
    },
  });
});

module.exports = router;
