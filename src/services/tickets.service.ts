import { pool } from "../db/pool";
import { Ticket, TicketStatus } from "../types/ticket";

export async function createTicket(input: {
  title: string;
  description?: string;
}): Promise<Ticket> {
  const res = await pool.query<Ticket>(
    `
    INSERT INTO tickets (title, description)
    VALUES ($1, $2)
    RETURNING id, title, description, status, created_at
    `,
    [input.title, input.description ?? null]
  );
  return res.rows[0]!;
}

export async function listTickets(params?: {
  status?: TicketStatus;
  limit?: number;
  offset?: number;
}): Promise<Ticket[]> {
  const limit = Math.min(Math.max(params?.limit ?? 20, 1), 100);
  const offset = Math.max(params?.offset ?? 0, 0);

  if (params?.status) {
    const res = await pool.query<Ticket>(
      `
      SELECT id, title, description, status, created_at
      FROM tickets
      WHERE status = $1
      ORDER BY created_at DESC
      LIMIT $2 OFFSET $3
      `,
      [params.status, limit, offset]
    );
    return res.rows;
  }

  const res = await pool.query<Ticket>(
    `
    SELECT id, title, description, status, created_at
    FROM tickets
    ORDER BY created_at DESC
    LIMIT $1 OFFSET $2
    `,
    [limit, offset]
  );
  return res.rows;
}

export async function updateTicket(
  id: number,
  patch: Partial<{ title: string; description: string; status: TicketStatus }>
): Promise<Ticket | null> {
  // Build a safe dynamic update
  const fields: string[] = [];
  const values: any[] = [];
  let i = 1;

  if (patch.title !== undefined) {
    fields.push(`title = $${i++}`);
    values.push(patch.title);
  }
  if (patch.description !== undefined) {
    fields.push(`description = $${i++}`);
    values.push(patch.description);
  }
  if (patch.status !== undefined) {
    fields.push(`status = $${i++}`);
    values.push(patch.status);
  }

  if (fields.length === 0) return await getTicketById(id);

  values.push(id);

  const res = await pool.query<Ticket>(
    `
    UPDATE tickets
    SET ${fields.join(", ")}
    WHERE id = $${i}
    RETURNING id, title, description, status, created_at
    `,
    values
  );

  return res.rows[0] ?? null;
}

export async function deleteTicket(id: number): Promise<boolean> {
  const res = await pool.query(`DELETE FROM tickets WHERE id = $1`, [id]);
  return res.rowCount === 1;
}

export async function getTicketById(id: number): Promise<Ticket | null> {
  const res = await pool.query<Ticket>(
    `
    SELECT id, title, description, status, created_at
    FROM tickets
    WHERE id = $1
    `,
    [id]
  );
  return res.rows[0] ?? null;
}