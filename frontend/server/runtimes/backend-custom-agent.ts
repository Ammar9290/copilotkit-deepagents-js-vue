/**
 * Use any model router — https://docs.copilotkit.ai/vue/deepagents/backend/custom-agent
 *
 * The three Quick Start files are loaded as printed (they call an
 * un-imported `createCopilotEndpoint`, so none can load). Every "Examples"
 * snippet is a self-contained module exporting its `agent` (export line is
 * glue) and is registered under its own key. `default` is "With Tools — AI SDK".
 */
import type { AbstractAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

import { tryImport, withStatus, type SnippetStatus } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";

const basePath = "/api/pages/backend-custom-agent";
const status: SnippetStatus[] = [];
type M = { agent?: AbstractAgent };

const loaders: Record<string, () => Promise<unknown>> = {
  "quickstart-aisdk": () => import("../pages/backend-custom-agent/copilotkit.aisdk"),
  "quickstart-tanstack": () => import("../pages/backend-custom-agent/copilotkit.tanstack"),
  "quickstart-custom": () => import("../pages/backend-custom-agent/copilotkit.custom"),
  "tools-aisdk": () => import("../pages/backend-custom-agent/tools.aisdk"),
  "tools-tanstack": () => import("../pages/backend-custom-agent/tools.tanstack"),
  "tools-custom": () => import("../pages/backend-custom-agent/tools.custom"),
  "reasoning-aisdk": () => import("../pages/backend-custom-agent/reasoning.aisdk"),
  "reasoning-tanstack": () => import("../pages/backend-custom-agent/reasoning.tanstack"),
  "context-aisdk": () => import("../pages/backend-custom-agent/context.aisdk"),
  "context-tanstack": () => import("../pages/backend-custom-agent/context.tanstack"),
  "props-aisdk": () => import("../pages/backend-custom-agent/props.aisdk"),
  "props-tanstack": () => import("../pages/backend-custom-agent/props.tanstack"),
};

const agents: Record<string, AbstractAgent> = {};
for (const [key, load] of Object.entries(loaders)) {
  const mod = await tryImport<M>(load, `${key}.ts`, status);
  if (mod?.agent) {
    agents[key] = mod.agent;
    status[status.length - 1].note = `registered as \`${key}\``;
  }
}
if (agents["tools-aisdk"]) agents.default = agents["tools-aisdk"];

// harness: `as never` — the map is typed with the app's @ag-ui/client 1.0.4;
// the runtime declares its own nested 1.0.2.
const runtime = new CopilotRuntime({ agents: agents as never });

export default definePageRuntime({
  basePath,
  listener: withStatus(basePath, () => status, createCopilotNodeListener({ runtime, basePath, cors: true })),
  description: "Use any model router — BuiltInAgent factory mode, one agent per snippet",
});
