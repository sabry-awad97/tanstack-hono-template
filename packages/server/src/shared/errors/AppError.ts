/**
 * Custom application error class for structured error handling
 */

export class AppError extends Error {
  constructor(
    message: string,
    public readonly statusCode: 400 | 404 | 409 | 500 = 500,
    public readonly isOperational: boolean = true
  ) {
    super(message);
    this.name = "AppError";
    Error.captureStackTrace(this, this.constructor);
  }
}
