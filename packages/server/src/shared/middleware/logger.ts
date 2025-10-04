/**
 * Request/Response logging middleware
 */

import type { Context, Next } from "hono";

export const logger = async (c: Context, next: Next) => {
  const start = Date.now();
  const method = c.req.method;
  const path = c.req.path;

  console.log(`📥 [REQUEST] ${method} ${path}`);

  await next();

  const duration = Date.now() - start;
  const status = c.res.status;
  const statusIcon =
    status >= 200 && status < 300 ? "✅" : status >= 400 ? "❌" : "⚠️";

  console.log(
    `📤 [RESPONSE] ${statusIcon} ${status} | ${method} ${path} | ${duration}ms`
  );
};
