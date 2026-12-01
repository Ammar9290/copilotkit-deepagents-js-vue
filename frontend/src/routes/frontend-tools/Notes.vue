<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Works as printed: the agent calls the browser tool and the ref changes",
    body: "Verified 2026-11-13: \"Show me only sev1 incidents\" → the model calls `filter_incidents({ severity: \"sev1\" })`, the handler runs in the page, and \"Current filter:\" flips from `all` to `sev1`. The handler's return value goes back as the tool result and the model confirms in one line. No console errors.",
  },
  {
    title: "No backend on the page — the Deep Agent is this repo's",
    tone: "warn",
    body: [
      "The page says the agent \"discovers the name, description, and parameter schema through the runtime connection\" but never shows an agent or a runtime for Deep Agents. What actually forwards a browser tool to a Deep Agent is `copilotkitMiddleware` from `@copilotkit/sdk-js/langgraph` in `createDeepAgent({ middleware })` — a Vue reader has to find that on the React Deep Agents pages.",
      "`backend/src/frontendTools.ts` defines no tools of its own; `filter_incidents` exists only in the browser.",
    ],
  },
  {
    title: "\"Filter the visible incident list\" — there is no incident list",
    body: "The snippet's template is `<p>Current filter: {{ severity }}</p>` and a chat. The tool description promises a list the page never renders, so the demo shows only the label changing.",
  },
  {
    title: "No layout in the snippet",
    body: "`DashboardAgent.vue` renders a paragraph and a bare `<CopilotChat />` with no height, and App.vue adds no wrapper. The demo frame gives it a scrolling container (marked `harness:` in Demo.vue); the snippets are untouched apart from `runtime-url`.",
  },
  {
    title: "runtime-url changed: /api/copilotkit → /api/pages/frontend-tools (harness)",
    body: "The page's App.vue points at `/api/copilotkit`, which in this repo is the Quickstart's BuiltInAgent. The only edit, marked in App.vue.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/DashboardAgent.vue — verbatim", file: "frontend/src/routes/frontend-tools/components/DashboardAgent.vue", region: "dashboard-agent" },
  { title: "src/App.vue — verbatim except runtime-url", file: "frontend/src/routes/frontend-tools/App.vue", region: "app" },
  { title: "Deep Agent (harness — the page prints none)", file: "backend/src/frontendTools.ts", region: "agent" },
  { title: "Runtime (harness)", file: "frontend/server/runtimes/frontend-tools.ts" },
];
</script>

<template>
  <RouteNotes
    path="/frontend-tools"
    :what="[
      'A tool the agent calls that runs in the browser: `useFrontendTool` registers `filter_incidents` with a Zod schema and a handler that sets a Vue ref. The Deep Agent sees it through `copilotkitMiddleware` and calls it like any server tool; the handler\'s return value becomes the tool result.',
    ]"
    :try-it="{
      prompts: ['Show me only sev1 incidents', 'Reset the filter to all', 'Now show sev3'],
      expect: '“Current filter:” above the chat changes to the requested severity, then the agent confirms in one sentence.',
      fail: 'The agent answers in prose and the label stays `all`: the tool never reached the model (copilotkitMiddleware missing from the graph, or the runtime-url points at another agent).',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
