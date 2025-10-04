/**
 * Health check controller
 */

import type { Context } from "hono";

export class HealthController {
  check = async (c: Context) => {
    return c.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  };
}
