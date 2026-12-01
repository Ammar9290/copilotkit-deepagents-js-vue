/**
 * Runtime HTTP endpoints — https://docs.copilotkit.ai/vue/deepagents/backend/runtime-endpoints
 *
 * Multi-route mode (the page's default): the single-route snippet's runtime,
 * served by `createCopilotRuntimeHandler` with `mode` omitted, as the page's
 * "Choose a Runtime route mode" step says. harness: the handler line is ours
 * (the page prints only the single-route variant of it), requests are
 * rebased onto the page's `/api/copilotkit`, and createCopilotNodeHandler
 * adapts the fetch handler to node:http.
 */
import { createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import { createCopilotNodeHandler } from "@copilotkit/runtime/v2/node";

import { rebase } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";
import { runtime } from "../pages/backend-runtime-endpoints/route.single-route";

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

const basePath = "/api/pages/backend-runtime-endpoints";
export default definePageRuntime({
  basePath,
  listener: rebase(basePath, "/api/copilotkit", createCopilotNodeHandler(handler)),
  description: "Runtime endpoints — multi-route (createCopilotRuntimeHandler)",
});
