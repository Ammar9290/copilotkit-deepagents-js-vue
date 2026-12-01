<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The only frontend snippet is React, with an undefined catalog",
    tone: "warn",
    body: [
      "`<CopilotKit a2ui={{ catalog: myCatalog }}>` in `frontend/src/app/page.tsx` — React JSX on a Vue page, and `myCatalog` is never defined. The Vue provider does accept the same thing (`:a2ui=\"{ catalog }\"`, `@copilotkit/vue` 1.87.0), but the page never says so.",
      "The \"Bring Your Own Catalog\" link (`../../../../generative-ui/a2ui/dynamic-schema`) climbs out of `/vue/deepagents` to the docs-root Dynamic Schema page, whose BYOC section builds the catalog with `@copilotkit/a2ui-renderer` `createCatalog` — not a Vue page.",
      "harness: the demo mounts a plain provider + `CopilotChat` with no catalog, so the A2UI basic catalog is used.",
    ],
  },
  {
    title: "`injectA2UITool: false` is described differently on the Fixed Schema page",
    tone: "warn",
    body: "Here `false` \"turns A2UI off entirely — nothing is injected and no surfaces render\". Fixed Schema uses `false` precisely so its own tool's surface still renders, and it does (verified on that route). The sentence here is wrong for `@copilotkit/runtime` 1.87.0: `false` only stops the tool injection.",
  },
  {
    title: "Backend is Python-only",
    tone: "warn",
    body: "`agent/a2ui_dynamic.py` (`CopilotKitMiddleware()`, `ChatOpenAI(model=\"gpt-6-luna\", reasoning_effort=\"none\")`). The TypeScript reading in `backend/src/a2uiDynamic.ts` uses `copilotkitMiddleware` from `@copilotkit/sdk-js/langgraph` 1.87.0, which does auto-inject and execute `generate_a2ui` when the runtime forwards `injectA2UITool` — verified: `generate_a2ui` → `render_a2ui` → `a2ui-surface` activity. The model is the repo's shared `MODEL`, not the page's.",
  },
  {
    title: "Runtime snippet: no imports, `myAgent` undefined, Next.js path",
    tone: "info",
    body: "Same six lines as Fixed Schema with `true`. harness: `CopilotRuntime` import and `myAgent = deepAgent(\"a2ui_dynamic_agent\")` added above the verbatim region.",
  },
  {
    title: "One run stalled on the progress placeholder",
    tone: "info",
    body: "On the first browser run (2026-11-13) the chat stayed on \"Generating UI…\" past 45 s; a direct run of the same prompt finished in ~10 s with a full surface, and the browser retry rendered. Most likely a runtime restart mid-run (the shared runtime reloads whenever any page's file changes); recorded in case it recurs.",
  },
];

const sources: SourceRef[] = [
  { title: "Runtime — verbatim (+ import / myAgent glue)", file: "frontend/server/runtimes/generative-ui-a2ui-dynamic-schema.ts" },
  { title: "Deep Agent — TypeScript reading of the page's Python", file: "backend/src/a2uiDynamic.ts", region: "dynamic-agent" },
  { title: "agent/a2ui_dynamic.py — as printed (not run)", file: "frontend/src/routes/generative-ui/a2ui/dynamic-schema/printed/a2ui_dynamic.py" },
  { title: "frontend/src/app/page.tsx — as printed (React, not run)", file: "frontend/src/routes/generative-ui/a2ui/dynamic-schema/printed/page.tsx" },
  { title: "Demo mount — harness, the page prints no Vue", file: "frontend/src/routes/generative-ui/a2ui/dynamic-schema/HarnessApp.vue" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/a2ui/dynamic-schema"
    :what="[
      'A2UI where the model designs the UI per request. With `injectA2UITool: true`, CopilotKit\'s LangGraph middleware gives the agent `generate_a2ui`; inside it a second model call streams `render_a2ui` arguments (components + data), and the A2UI middleware turns the stream into a surface — schema first, then data.',
      'Nothing is predefined: the same agent draws KPI tiles, pricing cards or forms depending on the prompt.',
    ]"
    :try-it="{
      prompts: ['Show me a KPI dashboard for an online store\'s last quarter'],
      expect: 'A \'Generating UI…\' skeleton, then a titled surface of KPI cards (Total Sales, Orders, Conversion…) above a short reply.',
      fail: 'Plain text only: the model skipped `generate_a2ui`, or `/info` lacks `a2uiEnabled`. Skeleton never resolves: check the runtime log for a restart during the run.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
