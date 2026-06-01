const express = require("express");
const requireApiKey = require("../middleware/apiKeyAuth");
const { protectedApiLimiter } = require("../middleware/rateLimiters");

const router = express.Router();

router.use(protectedApiLimiter);
router.use(requireApiKey);

router.get("/profile", (req, res) => {
  return res.json({
    success: true,
    data: {
      id: 1,
      name: "Cybersecurity Intern",
      role: "API User",
      access: "Protected by API key and rate limiting",
    },
  });
});

router.get("/security-status", (req, res) => {
  return res.json({
    success: true,
    controls: {
      rateLimiting: "enabled",
      cors: "restricted",
      apiKeyAuthentication: "enabled",
      csp: "enabled via Helmet",
      hsts: "enabled via Helmet",
      failedLoginMonitoring: "enabled via auth log + Fail2Ban config",
    },
  });
});

module.exports = router;
