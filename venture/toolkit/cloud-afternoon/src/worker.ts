// Pure request handler for the Step 5 toolkit Worker (Ledger Desk).
// Routes:
//   /hello            -> stateless greeting (proves Workers keep no memory)
//   /count/<company>  -> increments Durable Object named "company:<company>"
//   /rows             -> reads Neon `notes` inside a transaction scoped with set_config('app.company_id', ..., true)
//
// SECURITY NOTE (toolkit only):
//   `/count/<company>` and `x-test-company-id` on `/rows` take the company from the caller
//   ONLY so you can test two synthetic companies during Step 5.
//   From Step 20 onward, the company ID MUST ALWAYS come from verified sign-in — NEVER from caller input!

export interface DurableObjectStubLike {
  fetch(url: string): Promise<Response>;
}

export interface DurableObjectNamespaceLike {
  idFromName(name: string): unknown;
  get(id: unknown): DurableObjectStubLike;
}

export interface WorkerEnv {
  COMPANY_COUNTERS: DurableObjectNamespaceLike;
  DATABASE_URL?: string;
}

export interface NoteRow {
  id: number;
  company_id: string;
  body: string;
}

// Transaction-scoped query port: implementations MUST wrap:
//   BEGIN; SELECT set_config('app.company_id', $1, true); SELECT id, company_id, body FROM notes; COMMIT;
export type TenantRowsQueryFn = (companyId: string) => Promise<NoteRow[]>;

const COMPANY_SLUG_RE = /^[a-z0-9_-]{1,32}$/;

export function isValidCompanySlug(value: string): boolean {
  return COMPANY_SLUG_RE.test(value);
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export async function handleRequest(
  request: Request,
  env: WorkerEnv,
  queryRows: TenantRowsQueryFn,
): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;

  // Route 1: Stateless health/hello route.
  if (path === "/hello") {
    return jsonResponse({
      message: "Hello from Ledger Desk toolkit Worker (stateless).",
      step: "step-05-the-cloud-in-an-afternoon",
    });
  }

  // Route 2: Per-company counter backed by a named SQLite Durable Object.
  if (path.startsWith("/count/")) {
    const company = path.slice("/count/".length).trim();
    if (!isValidCompanySlug(company)) {
      return jsonResponse(
        {
          error:
            "Invalid company slug. Use 1-32 lowercase letters, digits, '_' or '-'.",
        },
        400,
      );
    }
    const doName = `company:${company}`;
    const id = env.COMPANY_COUNTERS.idFromName(doName);
    const stub = env.COMPANY_COUNTERS.get(id);
    const res = await stub.fetch("https://counter.internal/increment");
    const data = (await res.json()) as { count: number };
    return jsonResponse({
      company,
      durableObjectName: doName,
      count: data.count,
      warning:
        "Toolkit only: from Step 20 onward, company MUST come from verified sign-in.",
    });
  }

  // Route 3: Tenant-scoped rows from Neon Postgres under forced RLS.
  if (path === "/rows") {
    const rawCompany = request.headers.get("x-test-company-id")?.trim() ?? "";
    if (!isValidCompanySlug(rawCompany)) {
      return jsonResponse(
        {
          error:
            "Missing or invalid x-test-company-id header (fails closed; returns no rows).",
        },
        400,
      );
    }
    const rows = await queryRows(rawCompany);
    return jsonResponse({
      company: rawCompany,
      count: rows.length,
      rows,
      warning:
        "Toolkit only: x-test-company-id header is forbidden in production (Step 20+ uses verified sign-in).",
    });
  }

  return jsonResponse({ error: "Not found", path }, 404);
}
