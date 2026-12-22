// SQLite-backed Durable Object for Step 5: keeps an isolated counter per named company.
// Why the name decides whose state it is:
//   Workers call `env.COMPANY_COUNTERS.idFromName("company:<company>")`.
//   Every unique name maps to its own single-threaded Durable Object with its own SQLite storage.
//   In production (Step 20+), `<company>` MUST come from verified sign-in — never from a caller header or URL.

export interface SqlCursor {
  toArray(): Array<Record<string, unknown>>;
}

export interface SqlStorage {
  exec(query: string, ...bindings: unknown[]): SqlCursor;
}

export interface DurableObjectStorageLike {
  sql: SqlStorage;
}

export interface DurableObjectStateLike {
  storage: DurableObjectStorageLike;
}

export class CompanyCounter {
  private readonly sql: SqlStorage;

  constructor(state: DurableObjectStateLike) {
    this.sql = state.storage.sql;
    this.sql.exec(
      "CREATE TABLE IF NOT EXISTS counter (id INTEGER PRIMARY KEY CHECK (id = 1), value INTEGER NOT NULL)",
    );
  }

  increment(): number {
    this.sql.exec(
      "INSERT INTO counter (id, value) VALUES (1, 1) ON CONFLICT(id) DO UPDATE SET value = value + 1",
    );
    const rows = this.sql
      .exec("SELECT value FROM counter WHERE id = 1")
      .toArray();
    const first = rows[0];
    const value = first ? Number(first["value"]) : 0;
    return value;
  }

  async fetch(): Promise<Response> {
    const count = this.increment();
    return new Response(JSON.stringify({ count }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }
}
