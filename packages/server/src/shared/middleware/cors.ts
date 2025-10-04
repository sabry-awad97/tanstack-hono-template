/**
 * CORS configuration
 */

import { cors as honoCors } from "hono/cors";

export const corsMiddleware = honoCors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  credentials: true,
});
