<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Works as printed once the placeholder server is replaced",
    body: "With `mcpApps.servers` pointing at Excalidraw (the page's own first example server) and the page's `App.vue` unchanged apart from the runtime URL, asking for a diagram produced an Excalidraw canvas inline in the chat (2026-11-13). No frontend renderer was registered — the built-in `MCPAppsActivityRenderer` in `@copilotkit/vue` 1.87.0 handled it, as the page says.",
  },
  {
    title: "The server URL is a placeholder, and the example server's endpoint is not given",
    tone: "info",
    body: "`https://mcp.example.com/mcp` / `serverId: \"support-tools\"` cannot run. The example list links `https://mcp.excalidraw.com` (the site) — the Streamable HTTP endpoint is `/mcp`, which the reader has to guess. harness: the runtime uses `https://mcp.excalidraw.com/mcp`, `serverId: \"excalidraw\"`.",
  },
  {
    title: "`agent` is undefined; the agent requirement is unstated",
    tone: "warn",
    body: "The runtime snippet registers `{ default: agent }` without defining `agent`. Nor does the page say that the MCP server's tools reach a LangGraph / Deep Agent only if the agent forwards run-input tools to its model (CopilotKit middleware) — the Open Generative UI page spells that out, this one does not. harness: `agent = deepAgent(\"sample_agent\")`, which has `copilotkitMiddleware`.",
  },
  {
    title: "Runtime URL changed: `/api/copilotkit` → `/api/pages/generative-ui-mcp-apps`",
    body: "The only edit to `App.vue`. `/api/copilotkit` here is the Quickstart's BuiltInAgent runtime.",
  },
  {
    title: "Trusted-widget snippet type-checks; not exercised",
    tone: "info",
    body: "`:mcp-apps=\"{ allowSameOriginFallback: true }\"` matches the provider's `mcpApps` prop in 1.87.0 (kept in `TrustedWidgetApp.vue`, unmounted). Whether Excalidraw needs storage was not tested.",
  },
];

const sources: SourceRef[] = [
  { title: "src/App.vue — the page's code", file: "frontend/src/routes/generative-ui/mcp-apps/App.vue", region: "app" },
  { title: "server.ts — the page's runtime (server entry swapped for a real one)", file: "frontend/server/runtimes/generative-ui-mcp-apps.ts", region: "mcp-apps-runtime" },
  { title: "Trusted widget configuration — the page's code (not mounted)", file: "frontend/src/routes/generative-ui/mcp-apps/TrustedWidgetApp.vue", region: "trusted" },
  { title: "Deep Agent — sample_agent (shared)", file: "backend/src/sample.ts", region: "sample-agent" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/mcp-apps"
    :what="[
      'MCP Apps: MCP servers whose tools come with their own UI. The runtime\'s `mcpApps.servers` option applies the MCP Apps middleware, which hands the server\'s tools to the agent and, when one with a UI resource is called, fetches that resource and streams it to the chat as an activity.',
      'The Vue provider ships the renderer, so the page\'s `App.vue` is just a provider and `<CopilotChat />`; the widget runs in a sandboxed iframe.',
    ]"
    :try-it="{
      prompts: ['Draw a simple flowchart of a user login process in Excalidraw'],
      expect: 'An Excalidraw canvas appears inline in the chat and boxes and arrows draw into it.',
      fail: 'Text only: the agent never saw the MCP tools (check the runtime log for an MCP connection error) or the model chose not to call them.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
