<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The Deep Agents Quickstart never connects a Deep Agent",
    tone: "warn",
    body: [
      "The page is served at `/vue/deepagents/quickstart`, but its only agent is `new BuiltInAgent({ model: \"openai:gpt-6-luna\" })` registered as `default`. There is no `createDeepAgent`, no `LangGraphAgent`, no `langgraph.json` — and its own callout says BuiltInAgent *replaces* an existing agent rather than connecting to it, then tells the reader to \"use your framework's quickstart\", which is this page.",
      "A Vue reader who picked **Deep Agents** as their backend finishes this page with a chat that never touches one. Every other route in this repo wires its Deep Agent through `LangGraphAgent` the way the React Deep Agents Quickstart does (see `frontend/server/lib/deep-agent.ts`) — the Vue docs print none of that.",
    ],
  },
  {
    title: "Root page and /quickstart serve the same content",
    body: "`/vue/deepagents` and `/vue/deepagents/quickstart` return identical markdown (both titled `# Vue`). The sidebar lists them as Introduction and Quickstart.",
  },
  {
    title: "\"Where to go next\" links double the `/vue` segment",
    tone: "warn",
    body: "Generative UI, AG-UI Streams and Threads Drawer link to `/vue/deepagents/vue/...`, which 404. Same on Prebuilt Components (`/vue/deepagents/vue/prebuilt-components/chat` etc.).",
  },
  {
    title: "Port changed: 8200 → 8611 (harness deviation, not a doc defect)",
    body: "The only edit to the page's code. Another CopilotKit Vue harness on this machine owns 8200; with an absolute URL in App.vue, sharing the port would silently route this demo to the other project's runtime.",
  },
  {
    title: "`openai:gpt-6-luna` works",
    body: "Verified 2026-11-13 with a raw run against `/api/copilotkit/agent/default/run`: `RUN_FINISHED` with `model: gpt-6-luna` in `usage`.",
  },
];

const sources: SourceRef[] = [
  { title: "src/App.vue — the page's code", file: "frontend/src/routes/quickstart/App.vue", region: "quickstart-app" },
  { title: "server.ts — the page's runtime", file: "frontend/server/runtimes/quickstart.ts", region: "quickstart-runtime" },
  { title: "src/main.ts — the page's style import", file: "frontend/src/main.ts" },
  { title: "server.ts — the listener (harness composer)", file: "frontend/server.ts" },
];
</script>

<template>
  <RouteNotes
    path="/quickstart"
    :what="[
      'The minimum Vue setup: `CopilotKitProvider` pointed at a Node Copilot Runtime, `CopilotChat` inside it, and the stylesheet imported once in `main.ts`. The runtime registers one agent called `default`, so the chat needs no `agent-id`.',
      'The runtime is a separate Node process (`npm run dev:runtime`) built with `createCopilotNodeListener({ cors: true })` — Vite and the runtime are on different origins, which is why `cors: true` is required.',
    ]"
    :try-it="{
      prompts: ['Hi! What can you do?', 'Write a two-line poem about Vue.'],
      expect: 'A streamed reply in the chat. GET http://localhost:8611/api/copilotkit/info lists one agent, `default`, className BuiltInAgent.',
      fail: 'No reply: the runtime is not running or OPENAI_API_KEY is missing from frontend/.env. Unstyled chat: the styles.css import is gone from main.ts.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
