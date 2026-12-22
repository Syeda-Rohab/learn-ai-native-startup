-- Step 5 Neon Postgres Migration: multi-tenant `notes` table with FORCED Row-Level Security (RLS).
-- 100% synthetic demo data only (two made-up shops: shop_alpha and shop_beta).
-- Apply to your own FREE Neon database AFTER noting your plan limits.

-- 1. Table holding multiple companies' rows in one shared table.
CREATE TABLE IF NOT EXISTS notes (
  id BIGSERIAL PRIMARY KEY,
  company_id TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Enable AND FORCE Row-Level Security.
--    ENABLE turns policies on for non-owner roles.
--    FORCE makes policies apply EVEN to the table owner (preventing accidental owner leaks).
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes FORCE ROW LEVEL SECURITY;

-- 3. Drop old policy if re-running idempotently, then create strict tenant policy.
--    USING filters SELECT/UPDATE/DELETE rows.
--    WITH CHECK blocks INSERT/UPDATE rows claiming a different company_id.
--    current_setting('app.company_id', true) returns NULL when unset,
--    and `company_id = NULL` is never true -> returns 0 rows (fails closed!).
DROP POLICY IF EXISTS notes_tenant_isolation ON notes;
CREATE POLICY notes_tenant_isolation
  ON notes
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

-- 4. Least-privilege Worker role WITHOUT BYPASSRLS (replace password securely via Neon console/env, NEVER commit it).
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ledger_desk_worker') THEN
    CREATE ROLE ledger_desk_worker LOGIN PASSWORD 'CHANGE_ME_ONLY_IN_NEON' NOBYPASSRLS NOSUPERUSER NOCREATEDB NOCREATEROLE;
  END IF;
END
$$;

GRANT USAGE ON SCHEMA public TO ledger_desk_worker;
GRANT SELECT, INSERT ON TABLE notes TO ledger_desk_worker;
GRANT USAGE, SELECT ON SEQUENCE notes_id_seq TO ledger_desk_worker;

-- 5. Insert two synthetic companies' rows (run as owner inside per-tenant transactions so WITH CHECK passes).
BEGIN;
  SELECT set_config('app.company_id', 'shop_alpha', true);
  INSERT INTO notes (company_id, body)
  SELECT 'shop_alpha', 'Synthetic Alpha note: COD batch #A-101 reconciled.'
  WHERE NOT EXISTS (
    SELECT 1 FROM notes WHERE company_id = 'shop_alpha' AND body LIKE 'Synthetic Alpha note:%'
  );
COMMIT;

BEGIN;
  SELECT set_config('app.company_id', 'shop_beta', true);
  INSERT INTO notes (company_id, body)
  SELECT 'shop_beta', 'Synthetic Beta note: Return #B-202 awaiting inspection.'
  WHERE NOT EXISTS (
    SELECT 1 FROM notes WHERE company_id = 'shop_beta' AND body LIKE 'Synthetic Beta note:%'
  );
COMMIT;
