import express from "express";
import { ticketsRouter } from "./routes/tickets.routes";
import { errorMiddleware } from "./middleware/error.middleware";

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.use("/tickets", ticketsRouter);

  app.use(errorMiddleware);

  return app;
}