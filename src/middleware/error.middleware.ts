import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Validation failed",
      errors: err.errors.map((e) => ({ path: e.path.join("."), message: e.message }))
    });
  }

  // Basic handling for other errors
  console.error("Unhandled error:", err);
  return res.status(500).json({ message: "Internal server error" });
}