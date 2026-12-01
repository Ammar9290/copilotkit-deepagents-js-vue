<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Not reachable from the Vue + Deep Agents docs",
    tone: "warn",
    body: "Served only at `/mcp-servers`; `/vue/deepagents/mcp-servers` is the soft-404 shell.",
  },
  {
    title: "The page names no MCP server you can actually connect to",
    tone: "warn",
    body: "Every URL is an `example.com` placeholder (`my-mcp-server.example.com`, `search-mcp`, `db-mcp`, `staging`, `prod` …). There is no public server, no local one to start, and no tool list to expect, so nothing on the page can show an MCP tool being called. The demo keeps the placeholders exactly as printed.",
  },
  {
    title: "An unreachable `mcpServers` entry fails silently",
    tone: "warn",
    body: [
      "Every `mcpServers` agent (SSE, SSE + headers, HTTP, multiple, collisions, + server tool) **answers normally** — `RUN_FINISHED`, no `RUN_ERROR`. The runtime logs `[CopilotKit] MCP server … failed to connect — skipping it for this run` server-side only (`@copilotkit/runtime` 1.87.0, agent/index.mjs). Asked to list its tools, `default` names only the injected `AGUISendStateSnapshot`; `with-server-tools` names only `getUser`.",
      "The page never says a dead server is skipped rather than surfaced, so a reader with a wrong URL sees a working chat with no MCP tools and no error.",
    ],
  },
  {
    title: "`mcpClients` snippets: one crashes at start-up, three cannot load",
    tone: "warn",
    body: [
      "\"User-managed MCP clients\" does `await createMCPClient({ transport })` at module top level; against the placeholder it rejects with `TypeError: fetch failed`, so the whole module (and in a real app, the server) fails to start.",
      "\"Tool caching\" has no imports and uses `createMCPClient`, `transport` and the type `ToolSet` from nowhere → `ReferenceError: createMCPClient is not defined`. \"Combining with mcpServers\" uses an undefined `persistentClient`. \"Dynamic authentication\" loads (its undefined names are inside `tools()`) but every run fails with `RUN_ERROR \"isTokenExpired is not defined\"` — it also reassigns `currentClient`, which it never declares.",
    ],
  },
  {
    title: "The page contradicts itself on collisions",
    body: "\"Tool name collisions\" says every colliding MCP copy is kept and prefixed; \"Combining with mcpServers\" says that on a collision \"`mcpServers` tools take precedence\". Not verifiable here (no reachable server).",
  },
  {
    title: "Snippets without imports",
    body: "All but three snippets print no import of `BuiltInAgent`; the harness adds that one line (marked) where a snippet has no imports at all, and an `export` line everywhere. The transport table says `headers` is SSE-only; `MCPClientConfigHTTP` in 1.87.0 indeed has no `headers` (only `options`).",
  },
  {
    title: "The chat shows nothing when the run fails",
    tone: "warn",
    body: "With `@copilotkit/vue` 1.87.0, a run that ends in `RUN_ERROR` leaves only the user bubble in `CopilotChat` — no error text, no console error. The red strip under the demo is harness code: it prints what the provider reports through its `onError` prop (`agent_run_error_event: …`).",
  },
];

const sources: SourceRef[] = [
  { title: "src/copilotkit.ts — SSE transport (default)", file: "frontend/server/pages/built-in-agent-mcp-servers/sse.ts" },
  { title: "HTTP transport", file: "frontend/server/pages/built-in-agent-mcp-servers/http.ts" },
  { title: "Tool name collisions", file: "frontend/server/pages/built-in-agent-mcp-servers/collisions.ts" },
  { title: "Combining with server tools", file: "frontend/server/pages/built-in-agent-mcp-servers/with-server-tools.ts" },
  { title: "User-managed MCP clients (crashes at load)", file: "frontend/server/pages/built-in-agent-mcp-servers/mcp-clients.ts" },
  { title: "Tool caching (fails to load)", file: "frontend/server/pages/built-in-agent-mcp-servers/tool-caching.ts" },
  { title: "Dynamic authentication (fails at run)", file: "frontend/server/pages/built-in-agent-mcp-servers/dynamic-auth.ts" },
  { title: "The page runtime (harness)", file: "frontend/server/runtimes/built-in-agent-mcp-servers.ts" },
];
</script>

<template>
  <RouteNotes
    path="/built-in-agent/mcp-servers"
    :what="[
      'Giving a `BuiltInAgent` tools from MCP servers: `mcpServers` (agent-managed, a fresh SSE or Streamable-HTTP connection per run) or `mcpClients` (objects you create whose `.tools()` the agent calls).',
      'Each snippet is registered as its own agent with the page\'s placeholder URLs. Because none of them resolve, the demo shows what a reader actually gets: an agent that chats normally with zero MCP tools, or the load/run error for the snippets that cannot run.',
    ]"
    :try-it="{
      prompts: ['List the exact names of every tool you can call.'],
      expect: 'default (SSE) answers but lists no MCP tool; “+ defineTool(getUser)” lists only getUser; “mcpClients: dynamic auth” shows a run error. The strip at the bottom lists the three snippets that fail to load and why.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
