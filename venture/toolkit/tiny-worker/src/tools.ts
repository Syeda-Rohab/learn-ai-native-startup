// The single venture tool for Step 2: lookupCategories for Ledger Desk.
// Uses 100% synthetic (made-up) e-commerce chart-of-accounts data — zero real customer data.
import type { ToolDefinition } from "./types.ts";

export interface AccountCategory {
  code: string;
  name: string;
  type: "income" | "asset" | "expense";
  description: string;
}

// Synthetic chart of accounts for a made-up small online clothing seller using COD.
const SYNTHETIC_ACCOUNTS: Record<string, ReadonlyArray<AccountCategory>> = {
  ecommerce_clothing: [
    {
      code: "4000",
      name: "Sales Revenue",
      type: "income",
      description: "Customer orders for clothing items (prepaid and COD).",
    },
    {
      code: "1200",
      name: "COD Settlement Receivable",
      type: "asset",
      description: "Cash collected by courier partners not yet settled to the business.",
    },
    {
      code: "5000",
      name: "Cost of Goods Sold (COGS)",
      type: "expense",
      description: "Direct wholesale or manufacturing cost of garments sold.",
    },
    {
      code: "5100",
      name: "Courier & COD Fees",
      type: "expense",
      description: "Shipping charges, COD handling fees, and return-to-origin (RTO) courier costs.",
    },
    {
      code: "5200",
      name: "Returns & Refunds",
      type: "expense",
      description: "Customer refunds, exchange adjustments, and damaged/returned stock write-offs.",
    },
    {
      code: "5300",
      name: "Packaging Supplies",
      type: "expense",
      description: "Poly bags, boxes, labels, and tape used to ship orders.",
    },
    {
      code: "5400",
      name: "Marketing & Ads",
      type: "expense",
      description: "Social media ads, promotions, and product photography costs.",
    },
    {
      code: "5999",
      name: "Uncategorized Expense",
      type: "expense",
      description: "Temporary bucket when a transaction needs human review.",
    },
  ],
};

// Typed tool definition sent to the model so it knows what this tool does and when to call it.
export const LOOKUP_CATEGORIES_TOOL: ToolDefinition = {
  name: "lookupCategories",
  description:
    "Look up a synthetic business chart of accounts (codes, names, types, descriptions) so a transaction can be mapped to an allowed category instead of guessing.",
  inputSchema: {
    type: "object",
    properties: {
      business_type: {
        type: "string",
        description:
          "Business type key to look up, e.g. 'ecommerce_clothing'.",
      },
    },
    required: ["business_type"],
  },
};

export interface ToolExecutionResult {
  categories: ReadonlyArray<AccountCategory>;
  businessType: string;
  note: string;
}

// Validates tool input at runtime and returns synthetic categories only.
export function runLookupCategories(
  input: Record<string, unknown>,
): ToolExecutionResult {
  const rawType = input["business_type"];
  if (typeof rawType !== "string" || rawType.trim().length === 0) {
    throw new Error(
      "lookupCategories requires a non-empty string 'business_type'.",
    );
  }
  const businessType = rawType.trim();
  const categories = SYNTHETIC_ACCOUNTS[businessType];
  if (!categories) {
    return {
      businessType,
      categories: [],
      note: `No synthetic chart of accounts found for '${businessType}'. Available: ${Object.keys(SYNTHETIC_ACCOUNTS).join(", ")}.`,
    };
  }
  return {
    businessType,
    categories,
    note: "Synthetic demo chart of accounts only — not approved accounting advice.",
  };
}
