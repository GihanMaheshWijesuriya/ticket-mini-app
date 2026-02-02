import { z } from "zod";

export const createTicketSchema = z.object({
  title: z.string().min(3).max(255),
  description: z.string().max(5000).optional()
});

export const updateTicketSchema = z.object({
  title: z.string().min(3).max(255).optional(),
  description: z.string().max(5000).optional(),
  status: z.enum(["OPEN", "IN_PROGRESS", "CLOSED"]).optional()
});