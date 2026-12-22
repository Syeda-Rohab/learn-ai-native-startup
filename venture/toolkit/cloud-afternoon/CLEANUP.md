# Cleanup Checklist: `cloud-afternoon` (Step 5)

Track every cloud resource created during Step 5 and confirm deletion after testing `/rows` with `ledger_desk_worker` and saving `cloud.png`.

> **Current status (2026-12-23):** Both disposable resources below **EXIST and are LIVE for verification** (nothing deleted yet — awaiting final `/rows` live test, `cloud.png`, and explicit user approval to delete). Existing 14 Cloudflare Workers and existing Neon projects (`learn-mcp-phase2`, `my-first-project`) were **never touched**.

## Cloudflare Resources (Account `7c80393da1feab5c0cf70dacd8b57c55` — Workers Free, \$0)

- [ ] Worker `ledger-desk-toolkit` — **LIVE** (`https://ledger-desk-toolkit.syeda-rohab.workers.dev`, Version `f0ccbca5-6dc3-489c-84b7-f42279ad52a9`)
  - How to delete after approval: `npx wrangler delete --name ledger-desk-toolkit` (or Cloudflare Dashboard → Workers & Pages → `ledger-desk-toolkit` → Settings → Delete)
  - Verification: confirm URL returns `404` / Worker is absent in Workers list.
- [ ] Durable Object namespace `CompanyCounter` (SQLite storage, binding `COMPANY_COUNTERS`) — **LIVE**
  - How to delete after approval: removed automatically when deleting `ledger-desk-toolkit` (verify absent in Workers & Pages → Durable Objects).
- [ ] Worker secret `DATABASE_URL` — **UPLOADED** (privately by founder via `npx wrangler secret put DATABASE_URL` using rotated `ledger_desk_worker` credentials, `NOBYPASSRLS`)
  - Verified live `/rows` isolation: `shop_alpha` → 1 row (Alpha only), `shop_beta` → 1 row (Beta only), `shop_gamma` → 0 rows, missing / `../evil` headers → `400`.
  - How to delete after approval: removed automatically with Worker deletion (or `npx wrangler secret delete DATABASE_URL`).
- [ ] Billing notification (`billing_usage_alert`) — **Confirmed unavailable on Workers Free**
  - Cloudflare UI displayed: `"No eligible usage-based products are available on this account."` No payment method on file (`$0` hard free limits). Optional `Billing budget alert` ($1 threshold) exists if the user later adds an email recipient manually.

## Neon Resources (Org `Syed` / `org-dry-lake-27092060` — Free Plan, \$0)

- [ ] Disposable Neon project `ledger-desk-step5-test` (ID `autumn-water-56683554`, Branch `br-rough-heart-bnik33d8`, AWS US East 2 Ohio, Postgres 18, DB `neondb`) — **LIVE**
  - Contains: table `notes` (forced RLS, 2 synthetic rows `shop_alpha` & `shop_beta`) and least-privilege role `ledger_desk_worker` (`LOGIN=t`, `BYPASSRLS=f`, `SUPERUSER=f`).
  - How to delete after approval: Neon Console → `ledger-desk-step5-test` → Settings → Delete project (never touch `learn-mcp-phase2` or `my-first-project`).
  - Verification: confirm only the 2 original Neon projects remain in org `Syed`.

## Local Files & Scratch Cleanup

- [x] Temporary scratch script `init-worker-role.mjs` (outside Git repo) — **DELETED** (`SCRATCH_EXISTS=False`, `2026-12-23`).
- [ ] Local `.dev.vars` — **NOT CREATED** (verified ignored by `.gitignore:5:.dev.vars`).
