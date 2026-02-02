export type TicketStatus = "OPEN" | "IN_PROGRESS" | "CLOSED";

export type Ticket = {
  id: number;
  title: string;
  description: string | null;
  status: TicketStatus;
  created_at: string;
};