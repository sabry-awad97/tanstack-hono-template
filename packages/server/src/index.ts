/**
 * Main application entry point
 * Bootstraps the application with dependency injection
 */

import "dotenv/config";

import boxen from "boxen";
import { Hono } from "hono";
import * as pc from "picocolors";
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
const startupMessage = `
${pc.cyan(pc.bold("🚀 Server Starting..."))}

${pc.green("📍 Port:")}        ${pc.white(config.port.toString())}
${pc.green("🌐 URL:")}         ${pc.blue(pc.underline(`http://localhost:${config.port}`))}
${pc.green("🔧 Environment:")} ${pc.yellow(config.nodeEnv)}
${pc.green("⏰ Started at:")}  ${pc.white(new Date().toLocaleString())}
`;

console.log(
  boxen(startupMessage, {
    padding: 1,
    margin: 1,
    borderStyle: "round",
    borderColor: "cyan",
    title: "TanStack Hono Template",
    titleAlignment: "center",
  })
);

export default {
  port: config.port,
  fetch: app.fetch,
};
