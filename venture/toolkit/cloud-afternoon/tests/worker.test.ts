// LOCAL UNIT TESTS ONLY (zero network, zero cloud accounts, $0).
// IMPORTANT: The RLS simulation tests below verify the policy LOGIC in memory only —
// they do NOT replace running migrations/0001_notes_rls_verify.sql on real Neon Postgres!
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CompanyCounter, type SqlStorage } from "../src/counter.ts";
import {
  handleRequest,
  isValidCompanySlug,
  type DurableObjectNamespaceLike,
  type NoteRow,
} from "../src/worker.ts";

// Minimal in-memory SQLite fake exercising CompanyCounter's real increment SQL flow.
function createFakeSqlStorage(): SqlStorage {
  let value = 0;
  return {
    exec(query: string) {
      if (query.startsWith("INSERT INTO counter")) {
        value += 1;
      }
      return {
        toArray() {
          return query.startsWith("SELECT value") ? [{ value }] : [];
        },
      };
    },
  };
}

function createFakeNamespace(): DurableObjectNamespaceLike {
  const objects = new Map<string, CompanyCounter>();
  return {
    idFromName(name: string) {
      return name;
    },
    get(id: unknown) {
      const key = String(id);
      let instance = objects.get(key);
      if (!instance) {
        instance = new CompanyCounter({
          storage: { sql: createFakeSqlStorage() },
        });
        objects.set(key, instance);
      }
      return {
        fetch: () => instance.fetch(),
      };
    },
  };
}

// Mirrors Postgres policy: company_id = current_setting('app.company_id', true)
// When forceRls === false, simulates the table owner bypassing RLS (the classic bug!).
const SYNTHETIC_ROWS: ReadonlyArray<NoteRow> = [
  { id: 1, company_id: "shop_alpha", body: "Alpha COD batch #A-101" },
  { id: 2, company_id: "shop_beta", body: "Beta Return #B-202" },
];

function simulatedRlsSelect(options: {
  sessionCompanyId: string | null;
  filterCompanyId?: string;
  forceRls: boolean;
}): NoteRow[] {
  let rows = [...SYNTHETIC_ROWS];
  if (options.filterCompanyId !== undefined) {
    rows = rows.filter((r) => r.company_id === options.filterCompanyId);
  }
  if (!options.forceRls) {
    // Table owner bypasses RLS when FORCE ROW LEVEL SECURITY is missing!
    return rows;
  }
  if (!options.sessionCompanyId) {
    // current_setting('app.company_id', true) -> NULL -> 0 rows match.
    return [];
  }
  return rows.filter((r) => r.company_id === options.sessionCompanyId);
}

describe("cloud-afternoon local unit tests (NOT live Cloudflare/Neon proof)", () => {
  it("GET /hello returns stateless 200 JSON", async () => {
    const res = await handleRequest(
      new Request("https://example.invalid/hello"),
      { COMPANY_COUNTERS: createFakeNamespace() },
      async () => [],
    );
    assert.equal(res.status, 200);
    const body = (await res.json()) as { message: string };
    assert.match(body.message, /stateless/i);
  });

  it("keeps Durable Object counters isolated by company name", async () => {
    const env = { COMPANY_COUNTERS: createFakeNamespace() };
    const r1 = (await (
      await handleRequest(
        new Request("https://example.invalid/count/shop_alpha"),
        env,
        async () => [],
      )
    ).json()) as { durableObjectName: string; count: number };
    const r2 = (await (
      await handleRequest(
        new Request("https://example.invalid/count/shop_beta"),
        env,
        async () => [],
      )
    ).json()) as { durableObjectName: string; count: number };
    const r3 = (await (
      await handleRequest(
        new Request("https://example.invalid/count/shop_alpha"),
        env,
        async () => [],
      )
    ).json()) as { count: number };

    assert.equal(r1.durableObjectName, "company:shop_alpha");
    assert.equal(r1.count, 1);
    assert.equal(r2.durableObjectName, "company:shop_beta");
    assert.equal(r2.count, 1);
    assert.equal(r3.count, 2);
  });

  it("rejects invalid company slugs and missing x-test-company-id (fails closed)", async () => {
    const env = { COMPANY_COUNTERS: createFakeNamespace() };
    assert.equal(isValidCompanySlug("../evil"), false);
    const badCount = await handleRequest(
      new Request("https://example.invalid/count/..%2Fevil"),
      env,
      async () => [],
    );
    assert.equal(badCount.status, 400);

    const missingHeader = await handleRequest(
      new Request("https://example.invalid/rows"),
      env,
      async () => [...SYNTHETIC_ROWS],
    );
    assert.equal(missingHeader.status, 400);
  });

  it("passes validated header companyId into the transaction-scoped query port", async () => {
    const seen: string[] = [];
    const res = await handleRequest(
      new Request("https://example.invalid/rows", {
        headers: { "x-test-company-id": "shop_alpha" },
      }),
      { COMPANY_COUNTERS: createFakeNamespace() },
      async (companyId) => {
        seen.push(companyId);
        return simulatedRlsSelect({ sessionCompanyId: companyId, forceRls: true });
      },
    );
    assert.equal(res.status, 200);
    assert.deepEqual(seen, ["shop_alpha"]);
    const body = (await res.json()) as { count: number; rows: NoteRow[] };
    assert.equal(body.count, 1);
    assert.equal(body.rows[0]?.company_id, "shop_alpha");
  });

  it("SIMULATED RLS POLICY (in-memory only): fails without FORCE, passes with FORCE", () => {
    // Red check: without FORCE ROW LEVEL SECURITY, owner leaks both companies and unset sees all!
    assert.equal(
      simulatedRlsSelect({ sessionCompanyId: "shop_alpha", filterCompanyId: "shop_beta", forceRls: false }).length,
      1,
    );
    assert.equal(
      simulatedRlsSelect({ sessionCompanyId: null, forceRls: false }).length,
      2,
    );

    // Green check: with FORCE ROW LEVEL SECURITY, all three isolation rules hold.
    const alphaOnly = simulatedRlsSelect({ sessionCompanyId: "shop_alpha", forceRls: true });
    assert.equal(alphaOnly.length, 1);
    assert.equal(alphaOnly[0]?.company_id, "shop_alpha");

    const crossTenant = simulatedRlsSelect({
      sessionCompanyId: "shop_alpha",
      filterCompanyId: "shop_beta",
      forceRls: true,
    });
    assert.equal(crossTenant.length, 0);

    const noCompany = simulatedRlsSelect({ sessionCompanyId: null, forceRls: true });
    assert.equal(noCompany.length, 0);
  });
});
