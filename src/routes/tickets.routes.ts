import { Router } from "express";
import * as controller from "../controllers/tickets.controller";

export const ticketsRouter = Router();

ticketsRouter.post("/", controller.createTicket);
ticketsRouter.get("/", controller.listTickets);
ticketsRouter.put("/:id", controller.updateTicket);
ticketsRouter.delete("/:id", controller.deleteTicket);