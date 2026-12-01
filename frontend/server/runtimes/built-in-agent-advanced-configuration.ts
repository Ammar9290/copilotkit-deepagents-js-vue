/**
 * Advanced Configuration — https://docs.copilotkit.ai/advanced-configuration
 * (doc root; 404 under /vue/deepagents).
 *
 * Every `const agent = new BuiltInAgent({...})` snippet on the page is its own
 * module in server/pages/built-in-agent-advanced-configuration/ and is
 * registered under the key named after its section. `default` is the
 * "System prompt" snippet (the one whose effect is visible in a chat).
 * The `createSafeUrlDownload` fragment is not a complete statement and is not
 * loaded (finding).
 */
import type { AbstractAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

import { tryImport, withStatus, type SnippetStatus } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";

const basePath = "/api/pages/built-in-agent-advanced-configuration";
const status: SnippetStatus[] = [];
type M = { agent: AbstractAgent };

const loaders: Record<string, () => Promise<unknown>> = {
  "system-prompt": () => import("../pages/built-in-agent-advanced-configuration/system-prompt"),
  "multi-step": () => import("../pages/built-in-agent-advanced-configuration/multi-step"),
  "tool-choice": () => import("../pages/built-in-agent-advanced-configuration/tool-choice"),
  "generation-parameters": () => import("../pages/built-in-agent-advanced-configuration/generation-parameters"),
  "openai-reasoning": () => import("../pages/built-in-agent-advanced-configuration/openai-reasoning"),
  "anthropic-thinking": () => import("../pages/built-in-agent-advanced-configuration/anthropic-thinking"),
  overridable: () => import("../pages/built-in-agent-advanced-configuration/overridable"),
  "message-forwarding": () => import("../pages/built-in-agent-advanced-configuration/message-forwarding"),
  "url-download": () => import("../pages/built-in-agent-advanced-configuration/url-download"),
};

const agents: Record<string, AbstractAgent> = {};
for (const [key, load] of Object.entries(loaders)) {
  const mod = await tryImport<M>(load, `${key}.ts`, status);
  if (mod?.agent) {
    agents[key] = mod.agent;
    status[status.length - 1].note = `registered as \`${key}\``;
  }
}
if (agents["system-prompt"]) agents.default = agents["system-prompt"];

// harness: `as never` — the map is typed with the app's @ag-ui/client 1.0.4;
// the runtime declares its own nested 1.0.2.
const runtime = new CopilotRuntime({ agents: agents as never });

export default definePageRuntime({
  basePath,
  listener: withStatus(basePath, () => status, createCopilotNodeListener({ runtime, basePath, cors: true })),
  description: "Advanced Configuration — one BuiltInAgent per snippet",
});
