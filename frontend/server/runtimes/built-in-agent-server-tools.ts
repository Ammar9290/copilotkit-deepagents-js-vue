/**
 * Server Tools — https://docs.copilotkit.ai/server-tools
 * (not served under /vue/deepagents — the Built-in Agent guides live at the
 * doc root).
 *
 * `default` is the page's first snippet (getWeather, maxSteps 2), verbatim
 * in server/pages/built-in-agent-server-tools/copilotkit.ts. The page's other
 * snippets are printed without imports and against undefined helpers
 * (`search`, `db`, `searchFlights`); each is loaded on its own and its load
 * error is served at `<basePath>/_harness/status`.
 */
import { BuiltInAgent, CopilotRuntime, defineTool } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { z } from "zod";

import { tryImport, withStatus, type SnippetStatus } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";
import { builtInAgent } from "../pages/built-in-agent-server-tools/copilotkit";

const basePath = "/api/pages/built-in-agent-server-tools";
const status: SnippetStatus[] = [{ file: "copilotkit.ts", ok: true, note: "registered as `default`" }];

await tryImport(() => import("../pages/built-in-agent-server-tools/copilotkit.multiple-tools"), "copilotkit.multiple-tools.ts", status);
await tryImport(() => import("../pages/built-in-agent-server-tools/complex-schemas"), "complex-schemas.ts", status);
await tryImport(() => import("../pages/built-in-agent-server-tools/error-handling"), "error-handling.ts", status);
await tryImport(() => import("../pages/built-in-agent-server-tools/multi-step"), "multi-step.ts", status);

// harness: the page's "Error handling" claim ("the agent will see the error")
// cannot be run as printed (`db` is undefined), so this probe keeps its
// shape with the lookup stubbed to "not found". Not doc code.
const harnessGetUser = defineTool({
  name: "getUser",
  description: "Look up a user by email",
  parameters: z.object({ email: z.string().email().describe("The user's email address") }),
  execute: async ({ email }) => {
    throw new Error(`No user found with email: ${email}`);
  },
});

const runtime = new CopilotRuntime({
  agents: {
    default: builtInAgent,
    "harness-error-probe": new BuiltInAgent({ model: "openai:gpt-6-luna", tools: [harnessGetUser], maxSteps: 2 }),
  },
});

export default definePageRuntime({
  basePath,
  listener: withStatus(basePath, () => status, createCopilotNodeListener({ runtime, basePath, cors: true })),
  description: "Server Tools — BuiltInAgent + defineTool(getWeather)",
});
