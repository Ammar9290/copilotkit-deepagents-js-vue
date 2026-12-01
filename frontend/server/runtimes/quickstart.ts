/**
 * Quickstart — https://docs.copilotkit.ai/vue/deepagents/quickstart
 *
 * The page's `server.ts` runtime verbatim: one `default` BuiltInAgent on
 * `openai:gpt-6-luna`, mounted at `/api/copilotkit` with `cors: true`.
 *
 * Note what this is NOT: a Deep Agent. The Vue + Deep Agents Quickstart wires
 * CopilotKit's own BuiltInAgent and nothing else — its own callout says that
 * replaces your agent rather than connecting to it. That is recorded as a
 * finding on the route; this file keeps it exactly as printed.
 *
 * The page's `createServer(...).listen(...)` block is in `server.ts`, which
 * mounts this runtime beside the per-page ones on the same port.
 */

//#region quickstart-runtime
import { BuiltInAgent, CopilotRuntime } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    default: new BuiltInAgent({
      model: "openai:gpt-6-luna",
      prompt: "You are a helpful assistant for a Vue app.",
    }),
  },
});
//#endregion

import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/copilotkit",
  runtime,
  description: "Quickstart — BuiltInAgent default (verbatim)",
});
