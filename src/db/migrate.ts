import { pool } from "./pool";

async function migrate() {
  const sql = `
    CREATE TABLE IF NOT EXISTS tickets (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      status VARCHAR(20) NOT NULL DEFAULT 'OPEN',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
    CREATE INDEX IF NOT EXISTS idx_tickets_created_at ON tickets(created_at DESC);
  `;

  await pool.query(sql);
  console.log("✅ Migration complete");
  await pool.end();
}

migrate().catch((err) => {
  console.error("❌ Migration failed", err);
  process.exit(1);
});