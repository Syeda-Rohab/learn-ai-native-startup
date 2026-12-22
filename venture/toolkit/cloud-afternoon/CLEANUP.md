# Cleanup Checklist: `cloud-afternoon` (Step 5)

Track every cloud resource created during Step 5 and confirm deletion after testing `/hello`, `/count/<company>`, `/rows`, and saving `cloud.png`.

> **Current status (2026-12-23 / UTC 2026-12-22):** **ALL disposable Step 5 resources have been DELETED and verified gone.** Existing 14 Cloudflare Workers and existing Neon projects (`learn-mcp-phase2`, `my-first-project`) were **never touched**. Total cost: **`$0`**.

## Cloudflare Resources (Account `7c80393da1feab5c0cf70dacd8b57c55` — Workers Free, \$0)

- [x] Worker `ledger-desk-toolkit` — **DELETED & VERIFIED** (`2026-12-23` / UTC `2026-12-22`)
  - Deleted via: `npx --no-install wrangler delete --name ledger-desk-toolkit --force` (after verifying account ID `7c80393da1feab5c0cf70dacd8b57c55`).
  - Result: `Successfully deleted ledger-desk-toolkit` (`DELETE_EXIT=0`). No Cloudflare Containers were ever deployed.
  - Verification: `curl.exe -s -o NUL -w "HTTP_STATUS=%{http_code}" https://ledger-desk-toolkit.syeda-rohab.workers.dev/hello` → **`HTTP_STATUS=404`**.
- [x] Durable Object namespace `CompanyCounter` (SQLite storage, binding `COMPANY_COUNTERS`) — **DELETED WITH WORKER** (`2026-12-23` / UTC `2026-12-22`)
  - Removed automatically with `ledger-desk-toolkit` deletion.
- [x] Worker secret `DATABASE_URL` — **DELETED WITH WORKER** (`2026-12-23` / UTC `2026-12-22`)
  - Was uploaded privately by founder using rotated `ledger_desk_worker` credentials (`NOBYPASSRLS`) and removed automatically with `ledger-desk-toolkit` deletion.
- [x] Billing notification check (`billing_usage_alert`) — **Verified unavailable on Workers Free (kept `$0` / no card)**
  - Cloudflare UI displayed: `"No eligible usage-based products are available on this account."` No payment method on file (`$0` hard free limits).

## Neon Resources (Org `Syed` / `org-dry-lake-27092060` — Free Plan, \$0)

- [x] Disposable Neon project `ledger-desk-step5-test` (ID `autumn-water-56683554`, Branch `br-rough-heart-bnik33d8`, AWS US East 2 Ohio, Postgres 18, DB `neondb`) — **DELETED & VERIFIED** (`2026-12-23` / UTC `2026-12-22`)
  - Contained: table `notes` (forced RLS, 2 synthetic rows `shop_alpha` & `shop_beta`) and least-privilege role `ledger_desk_worker` (`LOGIN=t`, `BYPASSRLS=f`, `SUPERUSER=f`).
  - Deleted via: Neon Console → Settings → Delete project (confirmed exact name `ledger-desk-step5-test` & ID `autumn-water-56683554`).
  - Verification: reloaded `https://console.neon.tech/app/org-dry-lake-27092060/projects` — absent from active projects (`Search 2 projects…`, banner `1 project is set to be permanently deleted.`); **only** `learn-mcp-phase2` and `my-first-project` remain untouched.

## Local Files & Scratch Cleanup

- [x] Temporary scratch script `init-worker-role.mjs` (outside Git repo) — **DELETED** (`SCRATCH_EXISTS=False`, `2026-12-23`).
- [x] Local `.dev.vars` — **NOT CREATED** (verified ignored by `.gitignore:5:.dev.vars`).
