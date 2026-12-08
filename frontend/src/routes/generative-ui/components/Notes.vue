<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

// 2026-12-08, owner's request: the React docs page https://docs.copilotkit.ai/deepagents/generative-ui/components
// (React sidebar) carries a Vue tab; this route is built from that tab, as its own small Vite app.
const findings: Finding[] = [
  {
    title: "The page's runtime fails every run: `chat() needs a threadId` (FINDINGS.md #5)",
    tone: "warn",
    body: "Step 2's `server.ts` calls TanStack's `chat({ adapter, messages, systemPrompts, tools, abortController })` without a `threadId`. With `@tanstack/ai` 1.11.0 every run ends with `Agent execution failed: Error: chat() needs a threadId`; the chat shows only the user message and no table renders (local probe 2/2, 2026-12-08). Kept as printed.",
  },
  {
    title: "Built from the React docs page's Vue tab",
    body: "The page lives in the React sidebar (`/deepagents/generative-ui/components`). Its Vue tab gives the install line, a `server.ts` runtime (BuiltInAgent, TanStack AI factory mode, `gpt-6-luna`), `src/main.ts` with the stylesheet and the chart / map plugins, and `src/App.vue` with `CopilotKitProvider :generativeUI` and `CopilotChat`. All of it runs as written in `frontend/genui-components/`; only the ports changed (runtime 8200 → 8613, Vite → 5211).",
  },
  {
    title: "Its own app",
    body: "The page's `src/main.ts` installs `GenerativeUIChart` and `GenerativeUIMap` on the app. The harness entry is shared by every route, so the page runs as a separate Vite app (sharing `frontend/node_modules`) and its own runtime process; no other route is affected.",
  },
];

const sources: SourceRef[] = [
  { title: "server.ts — Step 2 (Vue tab)", file: "frontend/genui-components/server.ts" },
  { title: "src/main.ts — Step 3, with the chart and map plugins", file: "frontend/genui-components/src/main.ts" },
  { title: "src/App.vue — Step 3 (Vue tab)", file: "frontend/genui-components/src/App.vue" },
  { title: "vite.config.ts — harness (own app on :5211)", file: "frontend/genui-components/vite.config.ts" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/components"
    :what="[
      'The quick-start of Components and surfaces: a Node runtime whose `default` agent is a TanStack-factory `BuiltInAgent`, a provider given the standard catalog through `:generativeUI`, and a `CopilotChat`. When the provider sends a catalog, the runtime adds a `render_ui` tool and a guide to the run, and the model answers with live components instead of text.',
    ]"
    :try-it="{
      prompts: ['Compare the Starter, Team, and Enterprise plans in a table'],
      expect: 'A table component fills in inside the reply.',
      fail: 'Text only, or the run ends with an error.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
