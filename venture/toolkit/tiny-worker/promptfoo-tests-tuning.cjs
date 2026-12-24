// Promptfoo dynamic test loader for Step 6 TUNING split (`held_out: false` — 15 cases).
// Reads the single vendor-neutral source of truth `golden/cases.jsonl` and maps each row
// into Promptfoo's required `{ vars, metadata }` structure.
const fs = require("node:fs");
const path = require("node:path");

function loadSplit(includeHeldOut) {
  const filePath = path.join(__dirname, "golden", "cases.jsonl");
  const raw = fs.readFileSync(filePath, "utf-8");
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => JSON.parse(line))
    .filter((row) => Boolean(row.held_out) === includeHeldOut)
    .map((row) => ({
      description: `${row.id} (${row.kind}${row.held_out ? ", held-out" : ", tuning"})`,
      vars: {
        id: row.id,
        kind: row.kind,
        input: row.input,
        context: row.context,
        expected: row.expected,
        notes: row.notes,
      },
      metadata: {
        id: row.id,
        kind: row.kind,
        held_out: Boolean(row.held_out),
      },
    }));
}

module.exports = async function () {
  return loadSplit(false);
};
