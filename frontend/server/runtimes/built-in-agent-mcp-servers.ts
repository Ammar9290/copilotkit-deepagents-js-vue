/**
 * MCP Servers — https://docs.copilotkit.ai/mcp-servers (doc root; 404 under
 * /vue/deepagents).
 *
 * The page names no real MCP server — every URL is on example.com — so each
 * snippet is registered exactly as printed and the demo shows what a run does
 * against those placeholders. `default` is the first snippet (SSE transport).
 */
import type { AbstractAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

import { tryImport, withStatus, type SnippetStatus } from "../lib/doc-glue";
import { definePageRuntime } from "../lib/page-runtime";

const basePath = "/api/pages/built-in-agent-mcp-servers";
const status: SnippetStatus[] = [];
type M = { builtInAgent: AbstractAgent };

const loaders: Record<string, () => Promise<unknown>> = {
  sse: () => import("../pages/built-in-agent-mcp-servers/sse"),
  "sse-auth-headers": () => import("../pages/built-in-agent-mcp-servers/sse-auth-headers"),
  http: () => import("../pages/built-in-agent-mcp-servers/http"),
  multiple: () => import("../pages/built-in-agent-mcp-servers/multiple"),
  collisions: () => import("../pages/built-in-agent-mcp-servers/collisions"),
  "with-server-tools": () => import("../pages/built-in-agent-mcp-servers/with-server-tools"),
  "mcp-clients": () => import("../pages/built-in-agent-mcp-servers/mcp-clients"),
  "tool-caching": () => import("../pages/built-in-agent-mcp-servers/tool-caching"),
  "dynamic-auth": () => import("../pages/built-in-agent-mcp-servers/dynamic-auth"),
  "combining-clients": () => import("../pages/built-in-agent-mcp-servers/combining-clients"),
};

const agents: Record<string, AbstractAgent> = {};
for (const [key, load] of Object.entries(loaders)) {
  const mod = await tryImport<M>(load, `${key}.ts`, status);
  if (mod?.builtInAgent) {
    agents[key] = mod.builtInAgent;
    status[status.length - 1].note = `registered as \`${key}\``;
  }
}
if (agents.sse) agents.default = agents.sse;

// harness: `as never` — the map is typed with the app's @ag-ui/client 1.0.4;
// the runtime declares its own nested 1.0.2.
const runtime = new CopilotRuntime({ agents: agents as never });

export default definePageRuntime({
  basePath,
  listener: withStatus(basePath, () => status, createCopilotNodeListener({ runtime, basePath, cors: true })),
  description: "MCP Servers — one BuiltInAgent per snippet (example.com URLs)",
});
