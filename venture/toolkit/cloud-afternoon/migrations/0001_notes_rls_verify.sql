-- Step 5 LIVE Neon Postgres RLS Verification Script (run manually in Neon SQL Editor or psql).
-- Proves all three required isolation tests on REAL Postgres.

-- === RED PHASE PROOF (expect owner to LEAK both companies when FORCE is removed) ===
-- Run ONLY on your disposable Step 5 test database:
--   ALTER TABLE notes NO FORCE ROW LEVEL SECURITY;
--   SELECT company_id, body FROM notes;  -- <-- SHOULD RETURN BOTH shop_alpha AND shop_beta (FAIL!)
-- Then IMMEDIATELY restore:
--   ALTER TABLE notes FORCE ROW LEVEL SECURITY;

-- === TEST 1: Query as company A returns ONLY company A's rows ===
BEGIN;
  SELECT set_config('app.company_id', 'shop_alpha', true);
  SELECT company_id, body FROM notes ORDER BY id;
  -- Expected: 1 row (shop_alpha only).
COMMIT;

-- === TEST 2: Query as company A explicitly asking for company B returns 0 rows ===
BEGIN;
  SELECT set_config('app.company_id', 'shop_alpha', true);
  SELECT company_id, body FROM notes WHERE company_id = 'shop_beta';
  -- Expected: 0 rows.
COMMIT;

-- === TEST 3: Query with NO company set returns 0 rows (NOT everything) ===
BEGIN;
  RESET app.company_id;
  SELECT company_id, body FROM notes;
  -- Expected: 0 rows (fails closed because current_setting('app.company_id', true) is NULL).
COMMIT;

-- === CROSS-TENANT WRITE TEST (bonus): A trying to INSERT as B must fail ===
-- BEGIN;
--   SELECT set_config('app.company_id', 'shop_alpha', true);
--   INSERT INTO notes (company_id, body) VALUES ('shop_beta', 'Cross-tenant write attempt');
--   -- Expected: ERROR: new row violates row-level security policy for table "notes"
-- ROLLBACK;
