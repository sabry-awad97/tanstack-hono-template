/**
 * Environment configuration management
 */

export const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  cors: {
    origins: [
      process.env.CLIENT_URL || "http://localhost:5173",
      "http://localhost:3000",
    ],
  },
} as const;
