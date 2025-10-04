/**
 * Main application entry point
 * Bootstraps the application with dependency injection
 */

import "dotenv/config";

import { Hono } from "hono";
import { Container } from "./config/container";
import { config } from "./config/env";
import { registerRoutes } from "./interfaces/routes";
import { corsMiddleware, errorHandler, logger } from "./shared/middleware";

// Initialize application
const app = new Hono();

// Initialize dependency injection container
const container = new Container();

// Apply global middleware (order matters!)
app.use("*", corsMiddleware);
app.use("*", logger);
app.use("*", errorHandler);

// Root endpoint
app.get("/", (c) => {
  return c.json({
    message: "Welcome to Hono API",
    version: "2.0.0",
    documentation: "/api/health",
  });
});

// Register API routes
const api = app.basePath("/api");
registerRoutes(api, {
  healthController: container.healthController,
});

// Startup logging
console.log("\n🚀 ================================");
console.log("🚀 Server Starting...");
console.log("🚀 ================================");
console.log(`📍 Port: ${config.port}`);
console.log(`🌐 URL: http://localhost:${config.port}`);
console.log(`🔧 Environment: ${config.nodeEnv}`);
console.log(`⏰ Started at: ${new Date().toLocaleString()}`);
console.log("🚀 ================================\n");

export default {
  port: config.port,
  fetch: app.fetch,
};
