/**
 * Copilot Runtime — https://docs.copilotkit.ai/vue/deepagents/backend/copilot-runtime
 *
 * The page's "Setting up the runtime" route.ts is mounted as printed: a
 * fetch handler with `basePath: "/api/copilotkit"` and an empty `agents` map.
 * harness: requests to /api/pages/backend-copilot-runtime/* are rewritten to
 * /api/copilotkit/* before they reach it (so the page's basePath stays
 * verbatim), and `createCopilotNodeHandler` adapts the Next.js-style fetch
 * handler to node:http — the page shows only the Next.js route file.
 */
import { createCopilotNodeHandler } from "@copilotkit/runtime/v2/node";

import { rebase, tryImport, withStatus, type SnippetStatus } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";
import { GET } from "../pages/backend-copilot-runtime/route";

const basePath = "/api/pages/backend-copilot-runtime";
const status: SnippetStatus[] = [{ file: "route.ts", ok: true, note: `mounted at ${basePath} (empty agents map)` }];
await tryImport(() => import("../pages/backend-copilot-runtime/route.default-agent"), "route.default-agent.ts", status);
await tryImport(() => import("../pages/backend-copilot-runtime/route.agent-key"), "route.agent-key.ts", status);
await tryImport(() => import("../pages/backend-copilot-runtime/route.forward-headers"), "route.forward-headers.ts", status);

export default definePageRuntime({
  basePath,
  listener: withStatus(basePath, () => status, rebase(basePath, "/api/copilotkit", createCopilotNodeHandler(GET))),
  description: "Copilot Runtime — page route.ts (empty agents) via fetch handler",
});
