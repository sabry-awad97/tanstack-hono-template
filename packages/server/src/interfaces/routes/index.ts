/**
 * Central route registration
 */

import type { Hono } from "hono";
import type { HealthController } from "../controllers";
import { registerHealthRoutes } from "./healthRoutes";

export interface RouteControllers {
  healthController: HealthController;
}

export function registerRoutes(app: Hono, controllers: RouteControllers): void {
  registerHealthRoutes(app, controllers.healthController);
}

export * from "./healthRoutes";
