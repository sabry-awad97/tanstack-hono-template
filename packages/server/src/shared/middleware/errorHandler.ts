/**
 * Global error handling middleware
 */

import type { Context, Next } from "hono";
import { AppError } from "../errors/AppError";

export const errorHandler = async (c: Context, next: Next) => {
  try {
    await next();
  } catch (error) {
    console.error("❌ Error:", error);

    if (error instanceof AppError) {
      return c.json(
        {
          error: error.message,
          statusCode: error.statusCode,
        },
        error.statusCode
      );
    }

    // Handle unknown errors
    return c.json(
      {
        error: "Internal server error",
        statusCode: 500,
      },
      500
    );
  }
};
