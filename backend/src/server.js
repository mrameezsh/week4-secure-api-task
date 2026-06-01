const express = require("express");
const morgan = require("morgan");

const env = require("./config/env");
const securityHeaders = require("./middleware/securityHeaders");
const corsMiddleware = require("./middleware/corsOptions");
const { generalLimiter } = require("./middleware/rateLimiters");
const { ensureLogFileExists } = require("./utils/authLogger");
const authRoutes = require("./routes/auth.routes");
const secureRoutes = require("./routes/secure.routes");

const app = express();

app.set("trust proxy", 1);

ensureLogFileExists();

app.use(securityHeaders);
app.use(corsMiddleware);
app.use(generalLimiter);
app.use(express.json({ limit: "10kb" }));
app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Week 4 secure API is running",
    security: {
      rateLimiting: true,
      cors: true,
      apiKeyAuth: true,
      csp: true,
      hsts: true,
      monitoring: "failed login logging for Fail2Ban",
    },
  });
});

app.use("/auth", authRoutes);
app.use("/api", secureRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found.",
  });
});

app.use((err, req, res, next) => {
  if (err && String(err.message || "").startsWith("CORS blocked origin")) {
    return res.status(403).json({
      success: false,
      error: "CORS policy blocked this origin.",
    });
  }

  console.error("Unhandled error:", err);
  return res.status(500).json({
    success: false,
    error: "Internal server error.",
  });
});

app.listen(env.port, () => {
  console.log(`Week 4 secure API running on http://localhost:${env.port}`);
  console.log(`Auth log path: ${env.authLogPath}`);
});
