// Honest live RLS verification gate script.
// NEVER fakes a pass: exits 1 with clear instructions unless NEON_DATABASE_URL is configured.
// Once your own free Neon database is created and migrated with migrations/0001_notes_rls.sql,
// run migrations/0001_notes_rls_verify.sql in Neon's SQL Editor (or wire pg / @neondatabase/serverless here).

const dbUrl = process.env["NEON_DATABASE_URL"]?.trim() ?? "";

if (!dbUrl) {
  console.error(
    "LIVE RLS TEST NOT RUN: NEON_DATABASE_URL is not set. Under strict $0 offline mode, no live Neon database exists yet.",
  );
  console.error(
    "Next step: create your free Neon database, apply migrations/0001_notes_rls.sql, and execute migrations/0001_notes_rls_verify.sql (including the NO FORCE red phase) to capture real Postgres proof.",
  );
  process.exit(1);
}

console.error(
  "NEON_DATABASE_URL detected, but no Postgres client package is installed in this zero-node_modules scaffold. Run migrations/0001_notes_rls_verify.sql directly in the Neon SQL Editor (or install @neondatabase/serverless after approval).",
);
process.exit(1);
