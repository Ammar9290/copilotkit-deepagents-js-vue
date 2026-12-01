<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Every frontend file is React",
    tone: "warn",
    body: [
      "`chat.tsx`, `json-render-renderer.tsx`, `catalog.ts`, `registry.tsx` import `@copilotkit/react-core/v2`, `react` and `@json-render/react`. The subtitle itself says \"a typed React registry\". A Vue reader gets nothing to run; the route does not port it (no React or json-render package is installed).",
      "The integration point it names — `<CopilotChat>`'s `messageView.assistantMessage` slot — is a React prop. The Vue `CopilotChat` (`@copilotkit/vue` 1.87.0) customises messages through named/scoped slots, which the page never mentions.",
    ],
  },
  {
    title: "Files the snippets import are not shown",
    tone: "warn",
    body: "`./suggestions` (`useByocJsonRenderSuggestions`), `./types` (`JsonRenderSpec`), `./metric-card`, `./charts/bar-chart`, `./charts/pie-chart` — all deferred to a Code tab that the markdown does not include. `page.tsx` (the provider and runtime URL) is described in prose but not printed.",
  },
  {
    title: "No agent and no runtime on the page",
    tone: "warn",
    body: "Backend is described only as an output contract (one `{ root, elements }` object). `chat.tsx` addresses agent `byoc_json_render`, which nothing on the page defines. harness: `backend/src/jsonRender.ts` is a Deep Agent prompted to that contract, served as `default` by a harness runtime.",
  },
  {
    title: "Zod 4 required via a `zod4` alias",
    tone: "info",
    body: "`catalog.ts` imports `from \"zod4\"`, a package alias the reader must set up; the page mentions it in prose only. This repo's frontend has Zod 3.",
  },
  {
    title: "What the demo shows: the agent half, unrendered",
    tone: "info",
    body: "The demo is a plain Vue chat against the contract-following agent. The spec arrives as raw JSON text — exactly what a Vue reader who follows the backend contract but cannot use the React renderer would see.",
  },
];

const sources: SourceRef[] = [
  { title: "chat.tsx — as printed (React, not run)", file: "frontend/src/routes/generative-ui/json-render/printed/chat.tsx" },
  { title: "json-render-renderer.tsx — as printed (React, not run)", file: "frontend/src/routes/generative-ui/json-render/printed/json-render-renderer.tsx" },
  { title: "catalog.ts — as printed (not compiled)", file: "frontend/src/routes/generative-ui/json-render/printed/catalog.ts.txt" },
  { title: "registry.tsx — as printed (React, not run)", file: "frontend/src/routes/generative-ui/json-render/printed/registry.tsx" },
  { title: "Deep Agent — harness, written to the page's output contract", file: "backend/src/jsonRender.ts", region: "json-render-agent" },
  { title: "Runtime — harness (page prints none)", file: "frontend/server/runtimes/generative-ui-json-render.ts" },
  { title: "Demo mount — harness", file: "frontend/src/routes/generative-ui/json-render/HarnessApp.vue" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/json-render"
    :what="[
      'Bring-your-own-components generative UI: the agent replies with a `{ root, elements }` JSON spec, and a custom assistant-message renderer parses it and draws allowlisted components (MetricCard, BarChart, PieChart) through `@json-render/react`.',
      'On this Vue page all of the rendering half is React, so the demo can only show the agent\'s side of the contract.',
    ]"
    :try-it="{
      prompts: ['Show me Q3 revenue with a breakdown by region'],
      expect: 'Broken by design here: the reply is a raw `{ \'root\': …, \'elements\': … }` JSON object in a normal assistant bubble — no cards or charts.',
      fail: 'Prose instead of JSON: the agent ignored its contract prompt.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
