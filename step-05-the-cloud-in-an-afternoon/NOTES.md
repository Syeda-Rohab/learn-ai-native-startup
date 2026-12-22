Done when: `venture/toolkit/cloud-afternoon/` has the Worker (`/hello`, `/count/<company>` Durable Object, `/rows` transaction-scoped Neon RLS route), SQL migration (`notes` with `ENABLE` + `FORCE ROW LEVEL SECURITY` and `NOBYPASSRLS` role), passing local + live Neon RLS red→green proof, live `ledger-desk-toolkit` Worker verification, `cloud.png`, honest `CLEANUP.md` deletion confirmation, and my own personal fields recorded.

Route: On my own
Hours: in class ___ · at home ___ · with real people ___ · total 3 hours

# Step 5 notes: The Cloud in an Afternoon

## What I did

Built, tested locally, and deployed the Step 5 toolkit for **Ledger Desk (working name)** strictly at **`$0`** (zero payment cards, zero paid features, zero existing resources touched):

- **Worker & Durable Object (`venture/toolkit/cloud-afternoon/`):**
  - `wrangler.jsonc` — `ledger-desk-toolkit`, `compatibility_date: "2026-12-22"`, Durable Object `COMPANY_COUNTERS` → `CompanyCounter`, migration `v1` (`new_sqlite_classes: ["CompanyCounter"]`).
  - `cloudflare.config.ts` — equivalent `cf` 1.0 config reference (not installed; chose lighter `wrangler 4.177.0` + `@neondatabase/serverless 1.2.2` with `package-lock.json`).
  - `src/counter.ts`, `src/worker.ts`, `src/index.ts` — `/hello`, `/count/<company>` (DO name `company:<company>`), and `/rows` (single HTTP transaction calling `set_config('app.company_id', $1, true)` then `SELECT id, company_id, body FROM notes ORDER BY id`; fails closed with `400` on missing/invalid `x-test-company-id`).
  - `.dev.vars.example` — placeholder only; `.gitignore:5:.dev.vars` verified; no `.dev.vars` created.
  - `tests/worker.test.ts` — 5 local unit tests (`5/5` pass) + `tsc --noEmit` exit `0` + `wrangler deploy --dry-run` exit `0`.
- **Live Cloudflare Workers Free deployment (verified account `7c80393da1feab5c0cf70dacd8b57c55`):**
  - Live URL: `https://ledger-desk-toolkit.syeda-rohab.workers.dev`
  - Version ID: `f0ccbca5-6dc3-489c-84b7-f42279ad52a9` (`205.07 KiB / gzip: 55.57 KiB`, startup `14 ms`)
  - Verified live GET routes (**after** `DATABASE_URL` secret upload for `ledger_desk_worker`, `NOBYPASSRLS`):
    - `GET /hello` → `200` `{"message":"Hello from Ledger Desk toolkit Worker (stateless).","step":"step-05-the-cloud-in-an-afternoon"}`
    - `GET /count/shop_alpha` → `200` (`count: 3`, `company:shop_alpha` — persisted `1 → 2 → 3`; browser check later `4`)
    - `GET /count/shop_beta` → `200` (`count: 2`, `company:shop_beta` — isolated `1 → 2`; browser check later `3`)
    - `GET /rows` (`x-test-company-id: shop_alpha`) → `200` (`count: 1`, **only** `shop_alpha` row `id: 1`)
    - `GET /rows` (`x-test-company-id: shop_beta`) → `200` (`count: 1`, **only** `shop_beta` row `id: 2`)
    - `GET /rows` (`x-test-company-id: shop_gamma`, unknown tenant) → `200` (`count: 0`, `rows: []`)
    - `GET /rows` (missing header) → `400` (`Missing or invalid x-test-company-id header (fails closed; returns no rows).`)
    - `GET /rows` (`x-test-company-id: ../evil`) → `400` (`Missing or invalid x-test-company-id header (fails closed; returns no rows).`)
  - **Evidence:** `step-05-the-cloud-in-an-afternoon/cloud.png` (rendered verbatim from live `curl.exe` captures & Neon SQL Editor outputs; zero secrets, passwords, emails, or real customer data). Note: browser sandbox could not attach custom `x-test-company-id` headers, though headerless `/hello`, `/count/shop_alpha`, `/count/shop_beta`, and `/rows` (`400`) were also visited directly in the browser.
  - **Credential initialization (Method B):** initialized a disposable random password in memory via hardened scratch script `init-worker-role.mjs` (outside Git, deleted after use), rotated immediately via Neon Console **Reset password**, and uploaded `ledger_desk_worker`'s final `DATABASE_URL` privately via `npx wrangler secret put DATABASE_URL` (never shared in chat/logs/Git).
- **Live Neon Free-tier database (`ledger-desk-step5-test`, ID `autumn-water-56683554`, AWS US East 2 Ohio, Postgres 18, DB `neondb`):**
  - Applied `migrations/0001_notes_rls.sql`: `notes` table (`ENABLE` + `FORCE ROW LEVEL SECURITY`), policy `notes_tenant_isolation` (`USING` & `WITH CHECK` on `current_setting('app.company_id', true)`), role `ledger_desk_worker` (`LOGIN=t`, `BYPASSRLS=f`, `SUPERUSER=f`), and 2 synthetic rows (`shop_alpha`, `shop_beta`).
  - **Key real-world security finding:** Neon's default SQL Editor role `neondb_owner` has **`rolbypassrls = t`**, which bypasses even `FORCE ROW LEVEL SECURITY`. That proves the Worker **must** connect as `ledger_desk_worker` (`NOBYPASSRLS`), never `neondb_owner`.
  - **Live RLS RED phase (`NO FORCE ROW LEVEL SECURITY`):** returned **2 rows** (`shop_alpha` + `shop_beta`) — leak confirmed.
  - **Live RLS GREEN phase (`FORCE` restored, `SET LOCAL ROLE ledger_desk_worker` inside transactions):**
    - Test 1 (`app.company_id = 'shop_alpha'`, `ORDER BY id`) → **1 row** (`shop_alpha` only).
    - Test 2 (`app.company_id = 'shop_alpha'`, `WHERE company_id = 'shop_beta'`) → **0 rows**.
    - Test 3 (`app.company_id = ''`) → **0 rows** (fails closed).
    - Test 4 (cross-tenant `INSERT` as `shop_beta` while `app.company_id = 'shop_alpha'`) → **`ERROR: new row violates row-level security policy for table "notes" (SQLSTATE 42501)`** (rolled back cleanly).
    - Final table state verified: `relrowsecurity = t`, `relforcerowsecurity = t`, `rolbypassrls = f`, `rolsuper = f`, exact 2 synthetic rows unchanged.

## Billing notification & Neon plan limits (`$0` verified)

- **Cloudflare plan:** **Workers Free (`$0`)** — `No payment method on file`; `Durable Objects: Free tier`.
- **Cloudflare `billing_usage_alert`:** **Unavailable on Workers Free** — UI displayed `"No eligible usage-based products are available on this account."` Optional `Billing budget alert` (`$1` threshold) exists if an email recipient is added later (left unconfigured to avoid exposing email; zero charges possible without a card on Workers Free).
- **Neon plan:** **Free Plan (`$0 / month`)**, org `Syed` (`org-dry-lake-27092060`). Visible per-project limits: `1 GB` storage, `100` compute hours, `10` branches, autoscaling to `2 CU`. Existing projects (`learn-mcp-phase2`, `my-first-project`) untouched.

## Pending final items (awaiting founder confirmation & cleanup approval)

1. Delete disposable `ledger-desk-toolkit` Worker and `ledger-desk-step5-test` Neon project after explicit founder approval, verify deletion, and check off `CLEANUP.md`.
2. Fill founder-only fields below: `Hours`, `What I would do differently`, and the **3-line Reflection**.
3. Commit, tag `step-05-done`, and push after explicit approval (and optionally sync `upstream`).

## Dr. Gilsdorf rounds

- **Round 1 (local scaffold): 8.5/10.** Strict `tsc --noEmit`, `5/5` local unit tests, honest `run-live-rls-test.ts` gate, `.dev.vars.example` placeholder fixed after `work-checker` flagged connection-string syntax.
- **Round 2 (live Neon RLS + Cloudflare Workers Free end-to-end): 9.5/10 (awaiting cleanup & founder personal fields).** Caught real `neondb_owner BYPASSRLS=t` bypass, proved live RED (`NO FORCE` leaks 2 rows) and live GREEN (`4/4` under `ledger_desk_worker`, `SQLSTATE 42501`), caught Wrangler wrong-account login before deploy, initialized `ledger_desk_worker` safely via hardened Method B + immediate Console rotation, uploaded `DATABASE_URL` privately, verified all **8/8 live Worker requests** end-to-end against real Neon Postgres 18, generated clean `cloud.png`, and deleted the scratch script.
  - *Second AI review:* Not run (optional).

## What I would do differently

Main shuru mein Neon roles aur Cloudflare configuration ko zyada carefully verify karta, taake setup ki difficulties kam hotin.

## Practice

First attempt verified against the official Step 5 answer key via `practice.py score` (`step-05-the-cloud-in-an-afternoon/README.md`).

- **Domain 1 (Working with an AI Teammate Under Human Control, 1.1):** 1 of 2
- **Domain 4 (Durable Workers 4.4 / Multi-Tenant Data 4.7):** 6 of 8

Practice: 7 of 10 (1 A, 2 C, 3 B, 4 A C, 5 C, 6 C, 7 D, 8 B, 9 C, 10 A)
Missed: 4 (Domain 1, 1.1, re-read Key concepts), 5 (Domain 4, 4.7, re-read Key concepts), 6 (Domain 4, 4.4, re-read Key concepts)

## Reflection

- What I learned: Maine seekha ke multi-tenant data ko secure rakhne ke liye FORCE RLS aur restricted database role zaroori hain.
- What was hard, and how I got past it: Neon role aur Cloudflare secret configure karte waqt mujhe kuch difficulties aayin, lekin live tests se setup verify ho gaya.
- What I will learn next on my own: Maine Cloudflare Worker aur Neon ko $0 Free tier par connect karke tenant isolation test ki.
