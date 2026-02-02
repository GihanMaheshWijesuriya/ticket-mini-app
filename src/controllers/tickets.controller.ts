import { Request, Response, NextFunction } from "express";
import { createTicketSchema, updateTicketSchema } from "../validators/tickets.validator";
import * as service from "../services/tickets.service";

export async function createTicket(req: Request, res: Response, next: NextFunction) {
  try {
    const body = createTicketSchema.parse(req.body);
    const ticket = await service.createTicket(body);
    res.status(201).json(ticket);
  } catch (err) {
    next(err);
  }
}

export async function listTickets(req: Request, res: Response, next: NextFunction) {
  try {
    const status = req.query.status as any;
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const offset = req.query.offset ? Number(req.query.offset) : undefined;

    const tickets = await service.listTickets({ status, limit, offset });
    res.json({ items: tickets, count: tickets.length });
  } catch (err) {
    next(err);
  }
}

export async function updateTicket(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ message: "Invalid id" });

    const patch = updateTicketSchema.parse(req.body);
    const updated = await service.updateTicket(id, patch);

    if (!updated) return res.status(404).json({ message: "Ticket not found" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function deleteTicket(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) return res.status(400).json({ message: "Invalid id" });

    const ok = await service.deleteTicket(id);
    if (!ok) return res.status(404).json({ message: "Ticket not found" });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
}