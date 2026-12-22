// Cloudflare Worker entrypoint for `ledger-desk-toolkit`.
// Exports `CompanyCounter` (SQLite Durable Object) and the default fetch handler.
// Uses @neondatabase/serverless with a SINGLE transaction per /rows request:
//   SELECT set_config('app.company_id', $1, true)
//   SELECT id, company_id, body FROM notes ORDER BY id
// DATABASE_URL must belong to `ledger_desk_worker` (NOBYPASSRLS), stored ONLY in
// git-ignored .dev.vars (local) or `npx wrangler secret put DATABASE_URL` (deployed).
// Never log DATABASE_URL or connection error details that could leak credentials.
import { neon } from "@neondatabase/serverless";
import { CompanyCounter } from "./counter.ts";
import {
  handleRequest,
  type NoteRow,
  type WorkerEnv,
} from "./worker.ts";

export { CompanyCounter };

function createNeonRowsQuery(databaseUrl: string | undefined) {
  return async function queryRows(companyId: string): Promise<NoteRow[]> {
    const url = databaseUrl?.trim() ?? "";
    if (!url) {
      throw new Error(
        "DATABASE_URL secret is not configured. Store ledger_desk_worker's URL in .dev.vars (local) or via `npx wrangler secret put DATABASE_URL` (deployed).",
      );
    }
    const sql = neon(url);
    const results = await sql.transaction([
      sql`SELECT set_config('app.company_id', ${companyId}, true)`,
      sql`SELECT id, company_id, body FROM notes ORDER BY id`,
    ]);
    const rows = results[1] as Array<Record<string, unknown>> | undefined;
    if (!rows) {
      return [];
    }
    return rows.map((r) => ({
      id: Number(r["id"]),
      company_id: String(r["company_id"]),
      body: String(r["body"]),
    }));
  };
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    try {
      return await handleRequest(
        request,
        env,
        createNeonRowsQuery(env.DATABASE_URL),
      );
    } catch (err) {
      const msg =
        err instanceof Error && err.message.includes("DATABASE_URL")
          ? err.message
          : "Internal error (details withheld to protect secrets).";
      return new Response(JSON.stringify({ error: msg }), {
        status: 500,
        headers: { "content-type": "application/json" },
      });
    }
  },
};
