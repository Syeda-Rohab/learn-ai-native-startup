// Cloudflare CLI (cf 1.0) programmatic configuration for Step 5.
// Excluded from offline tsc --noEmit until the `cf` package is installed (strict $0 / zero node_modules locally).
// Syntax verified against https://developers.cloudflare.com/cf/get-started/first-worker/
// Do NOT put DATABASE_URL or any secret here — use .dev.vars locally and `cf workers secrets update` when deployed.
import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "ledger-desk-toolkit",
    entrypoint,
    compatibilityDate: "2026-12-22",

    exports: {
      CompanyCounter: exports.durableObject({
        storage: "sqlite",
      }),
    },

    env: {
      COMPANY_COUNTERS: bindings.durableObject({
        worker: "ledger-desk-toolkit",
        exportName: "CompanyCounter",
      }),
    },
  },
});
