/**
 * Model Selection — https://docs.copilotkit.ai/model-selection (doc root;
 * 404 under /vue/deepagents).
 *
 * One agent per snippet on the page (server/pages/built-in-agent-model-selection/).
 * `default` is the "Custom Models (AI SDK)" snippet; the provider-string
 * snippets also have their own routes (/openai, /anthropic, /google).
 */
import type { AbstractAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

import { tryImport, withStatus, type SnippetStatus } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";

const basePath = "/api/pages/built-in-agent-model-selection";
const status: SnippetStatus[] = [];
type M = { agent: AbstractAgent };

const loaders: Record<string, () => Promise<unknown>> = {
  "custom-model": () => import("../pages/built-in-agent-model-selection/custom-model"),
  "api-key": () => import("../pages/built-in-agent-model-selection/api-key"),
  azure: () => import("../pages/built-in-agent-model-selection/azure"),
  "openai-compatible": () => import("../pages/built-in-agent-model-selection/openai-compatible"),
  openrouter: () => import("../pages/built-in-agent-model-selection/openrouter"),
  minimax: () => import("../pages/built-in-agent-model-selection/minimax"),
  openai: () => import("../pages/built-in-agent-model-selection/openai"),
  anthropic: () => import("../pages/built-in-agent-model-selection/anthropic"),
  google: () => import("../pages/built-in-agent-model-selection/google"),
};

const agents: Record<string, AbstractAgent> = {};
for (const [key, load] of Object.entries(loaders)) {
  const mod = await tryImport<M>(load, `${key}.ts`, status);
  if (mod?.agent) {
    agents[key] = mod.agent;
    status[status.length - 1].note = `registered as \`${key}\``;
  }
}
if (agents["custom-model"]) agents.default = agents["custom-model"];

// harness: `as never` — the map is typed with the app's @ag-ui/client 1.0.4;
// the runtime declares its own nested 1.0.2.
const runtime = new CopilotRuntime({ agents: agents as never });

export default definePageRuntime({
  basePath,
  listener: withStatus(basePath, () => status, createCopilotNodeListener({ runtime, basePath, cors: true })),
  description: "Model Selection — one BuiltInAgent per snippet",
});
