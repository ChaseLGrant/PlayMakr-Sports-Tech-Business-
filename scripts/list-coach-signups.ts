/**
 * Lists /coaches free-spot signups, newest first.
 *   DATABASE_URL="postgresql://…" npm run coaches:list
 *   DATABASE_URL="postgresql://…" npm run coaches:list -- --csv > coach-signups.csv
 */
import { createDb } from "../lib/db/core";
import { listCoachSignups } from "../lib/server/coach-signups";

async function main() {
  const db = await createDb({ migrate: !process.env.DATABASE_URL });
  const rows = await listCoachSignups(db, 10000);
  if (process.argv.includes("--csv")) {
    const cols = ["created_at", "name", "email", "program", "role", "division", "phone", "time_sink", "status"] as const;
    const q = (v: unknown) => `"${String(v instanceof Date ? v.toISOString() : (v ?? "")).replace(/"/g, '""')}"`;
    console.log(cols.join(","));
    for (const r of rows) console.log(cols.map((c) => q(r[c])).join(","));
  } else {
    console.table(rows.map((r) => ({ ...r, id: undefined })));
    console.log(`${rows.length} signup(s).`);
  }
  await db.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
