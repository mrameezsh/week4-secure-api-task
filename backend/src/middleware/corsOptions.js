const cors = require("cors");
const env = require("../config/env");

const corsMiddleware = cors({
  origin(origin, callback) {
    // Allow non-browser tools like curl/Postman where Origin is not present.
    if (!origin) {
      return callback(null, true);
    }

    if (env.allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked origin: ${origin}`));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "x-api-key"],
  credentials: true,
  maxAge: 600,
});

module.exports = corsMiddleware;
