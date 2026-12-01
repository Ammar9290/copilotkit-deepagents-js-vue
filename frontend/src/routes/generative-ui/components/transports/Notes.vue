<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const B = "frontend/src/routes/generative-ui/components/transports/src";

const findings: Finding[] = [
  {
    title: "The runtime snippet is a Next.js file with an undefined `agent`",
    tone: "warn",
    body: "The only runtime code is titled `app/api/copilotkit/route.ts` — a Next.js route file — under the Vue tab group, where the runtime is a `server.ts` Node process. It uses `agent`, never defined on this page. Here `agent` is the Deep Agent `genui_agent` (harness line); `generativeUI: true` is kept as printed.",
  },
  {
    title: "Every Vue snippet is an unclosed opening tag",
    body: "The tool, markdown and agentIds examples each print only `<CopilotKitProvider …>` — no imports, no closing tag, no chat. The three `src/*.vue` files close them and add a chat (harness lines marked). The `agentIds` wrapper also passes `agent-id` to the chat so the same provider can be driven as `shop` and as `other`.",
  },
  {
    title: "All four behaviours match the page (Deep Agent, 2026-11-13)",
    body: [
      "**Tool**: the run carries the catalog envelope (`forwardedProps.copilotkit.ui`) with no context entries; the agent calls `render_ui` and a Table renders.",
      "**Markdown**: the run carries two context entries (\"Generative UI markdown guide…\", \"Generative UI component schema…\"); the reply has text plus an `a2ui` block rendered as a Table — no tool call. `copilotkitMiddleware` puts those entries into the Deep Agent's prompt.",
      "**agentIds ['shop'] as `shop`**: envelope sent, Table rendered. **As `other`**: no envelope (`forwardedProps.copilotkit.ui` absent), and the agent answers with a plain markdown table — \"the other agents get no catalog\".",
    ],
  },
  {
    title: "The tool transport for LangGraph names only Python",
    body: "\"For a LangGraph Python agent, add `CopilotKitMiddleware`.\" The TypeScript equivalent (`copilotkitMiddleware` from `@copilotkit/sdk-js/langgraph`, used by this route's Deep Agent) is not mentioned on a /vue/deepagents page.",
  },
  {
    title: "Small things",
    body: [
      "gpt-4o (this repo's Deep Agent default) sometimes sends a malformed Table (`rows: Expected array, received object`, logged by the provider as a warning); asking again rendered.",
      "\"drop the components … with `omit`\" links to `/generative-ui/components/standard-catalog#drop-components` — no `/vue/deepagents` prefix.",
    ],
  },
];

const sources: SourceRef[] = [
  { title: "Runtime — the page's block (agent: harness), plus demo keys", file: "frontend/server/runtimes/generative-ui-components-transports.ts" },
  { title: "src/ToolTransport.vue", file: `${B}/ToolTransport.vue` },
  { title: "src/MarkdownTransport.vue", file: `${B}/MarkdownTransport.vue` },
  { title: "src/OnlySomeAgents.vue", file: `${B}/OnlySomeAgents.vue` },
  { title: "Demo.vue — tabs (harness)", file: "frontend/src/routes/generative-ui/components/transports/Demo.vue" },
];

const what = [
  "How generated UI travels: the **tool** transport (default) gives the run a `render_ui` tool that the runtime validates as it streams; the **markdown** transport sends a schema and a writing guide as context, and the agent writes ```a2ui blocks in its reply. `agentIds` limits generative UI to some agents; the runtime's `generativeUI` option controls when the tool is added.",
  "The demo has a tab per provider snippet; `?tab=tool|markdown|shop|other` opens one directly.",
];
const tryIt = {
  prompts: ["Make up three SaaS plans (Starter, Team, Enterprise) and compare them in a table"],
  expect: "Tool / shop tabs: a Table surface, no text. Markdown tab: a sentence plus a Table inside the reply. Other tab: a plain markdown table (no generative UI).",
  fail: "Nothing renders on a tool tab: a rejected operation — ask again.",
};
</script>

<template>
  <RouteNotes path="/generative-ui/components/transports" :what="what" :try-it="tryIt" :findings="findings" :sources="sources" />
</template>
