/**
 * genui_agent — the Deep Agent behind the "Components and surfaces" family of
 * routes (surfaces, catalogs, standard catalog, state and actions, theming,
 * transports, adopt-from-A2UI).
 *
 * No Vue doc page prints a Deep Agent for this feature. The pages say "your
 * runtime needs no change: when the provider sends a catalog, the runtime
 * gives that run a `render_ui` tool and a short guide. Your agent must pass
 * the run's tools and context to its model" — and name only Python's
 * `CopilotKitMiddleware` for LangGraph. The TypeScript equivalent is
 * `copilotkitMiddleware` from @copilotkit/sdk-js/langgraph: it binds the run's
 * frontend tools (render_ui among them) and appends the run's context entries
 * (the catalog guide) to the system prompt. That is all this agent relies on.
 *
 * `search_products` is harness-authored: the catalogs/surfaces pages' catalog
 * says "Copy every value from a product of a tool result", which presumes a
 * product tool the pages never show.
 */

//#region genui-agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";
import { tool } from "langchain";
import { z } from "zod";

import { MODEL } from "./shared.js";

const PRODUCTS = [
  { productId: "p-101", name: "Trail Runner 2", price: 59, category: "running shoes", rating: 4.2 },
  { productId: "p-102", name: "Road Glide", price: 74, category: "running shoes", rating: 4.6 },
  { productId: "p-103", name: "Budget Sprint", price: 39, category: "running shoes", rating: 3.9 },
  { productId: "p-105", name: "Pace Lite", price: 49, category: "running shoes", rating: 4.0 },
  { productId: "p-106", name: "Daily Trainer", price: 55, category: "running shoes", rating: 4.3 },
  { productId: "p-104", name: "Marathon Pro", price: 149, category: "running shoes", rating: 4.8 },
  { productId: "p-201", name: "Rain Shell", price: 89, category: "jackets", rating: 4.4 },
  { productId: "p-202", name: "Down Puffer", price: 199, category: "jackets", rating: 4.7 },
  { productId: "p-301", name: "Day Pack 20L", price: 45, category: "bags", rating: 4.1 },
].map((p) => ({
  ...p,
  imageUrl: `https://placehold.co/240x160/png?text=${encodeURIComponent(p.name)}`,
}));

const searchProducts = tool(
  async ({ query, maxPrice }) => {
    const q = query.toLowerCase();
    const hits = PRODUCTS.filter(
      (p) =>
        (q === "" || p.category.includes(q) || p.name.toLowerCase().includes(q) || q.includes(p.category.split(" ")[0])) &&
        (maxPrice === undefined || p.price <= maxPrice),
    );
    return JSON.stringify(hits.length ? hits : PRODUCTS);
  },
  {
    name: "search_products",
    description:
      "Search the shop's products. Returns productId, name, price (USD), imageUrl, category and rating for each match.",
    schema: z.object({
      query: z.string().describe("What to look for, e.g. 'running shoes'. Empty for everything."),
      maxPrice: z.number().optional().describe("Only products at or under this price."),
    }),
  },
);

export const agent = createDeepAgent({
  model: MODEL,
  tools: [searchProducts],
  middleware: [copilotkitMiddleware],
  systemPrompt:
    "You are a helpful shop assistant. When a visual answer helps, render it with generative UI " +
    "using the render_ui tool and the components the app offers. For products, call search_products " +
    "first and copy every value from its result.",
});
//#endregion
