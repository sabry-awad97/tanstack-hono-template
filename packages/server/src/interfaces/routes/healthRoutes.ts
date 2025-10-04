/**
 * Health check routes
 */

import type { Hono } from "hono";
import type { HealthController } from "../controllers";

export function registerHealthRoutes(
  app: Hono,
  healthController: HealthController
): void {
  // GET /api/health - Health check
  app.get("/health", healthController.check);
}
