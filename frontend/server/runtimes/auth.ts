/**
 * Authentication — https://docs.copilotkit.ai/vue/deepagents/auth
 *
 * The page's onRequest + onBeforeHandler handler (server/pages/auth/handler.ts)
 * in front of a harness agent that echoes the forwarded Authorization header.
 * harness: requests are rebased onto the handler's `/api/copilotkit`, and
 * createCopilotNodeHandler adapts the fetch handler to node:http.
 */
import { createCopilotNodeHandler } from "@copilotkit/runtime/v2/node";

import { rebase } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";
import { handler } from "../pages/auth/handler";

const basePath = "/api/pages/auth";
export default definePageRuntime({
  basePath,
  listener: rebase(basePath, "/api/copilotkit", createCopilotNodeHandler(handler)),
  description: "Authentication — onRequest/onBeforeHandler + header-echo agent",
});
