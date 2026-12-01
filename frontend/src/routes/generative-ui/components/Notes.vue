<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The page's runtime fails every run: `chat() needs a threadId`",
    tone: "warn",
    body: [
      "Step 2's Vue `server.ts` calls TanStack's `chat({ adapter, messages, systemPrompts, tools, abortController })` without a `threadId`. Step 1 installs `@tanstack/ai` unpinned, which today resolves to **1.4.0** (the version installed here); its `chat()` throws first thing when `threadId` is missing.",
      "Every run therefore ends at once with `RUN_ERROR` — `\"chat() needs a threadId. Pass a non-empty string, for example the id of the conversation.\"` (code `INCOMPLETE_STREAM`). The chat shows the user message and nothing else; nothing appears in the browser console. Verified 2026-11-13 with `@copilotkit/runtime` 1.87.0, `@tanstack/ai` 1.4.0, `@tanstack/ai-openai` 1.1.1.",
      "TypeScript says so too: `tsc -p tsconfig.node.json` on the verbatim file reports `TS2345 … Property 'threadId' is missing in type '{ adapter; messages; systemPrompts; tools; abortController }'` at the `chat({` call — but `npx tsx server.ts`, which the page uses to start it, does not type-check, so the reader first meets it as the runtime error.",
      "Checked separately (a scratch copy of this runtime, not kept): adding `threadId: input.threadId` to the `chat()` options is the only change needed — the same prompt then streams a `render_ui` call and the standard `Table` renders in the chat. The route keeps the page's code, so the demo stays broken.",
    ],
  },
  {
    title: "No Deep Agent anywhere on a /vue/deepagents page",
    tone: "warn",
    body: [
      "The only agent is CopilotKit's `BuiltInAgent` in TanStack factory mode. A Deep Agents reader is told \"Already have CopilotKit running? Do step 3 only… your agent must pass the run's tools and context to its model… For a LangGraph **Python** agent, add `CopilotKitMiddleware`\" — nothing for a TypeScript Deep Agent.",
      "The TypeScript path does work: `copilotkitMiddleware` from `@copilotkit/sdk-js/langgraph` binds the run's `render_ui` and appends the guide (sent as a context entry) to the system prompt. Every sibling route in this section runs on such a Deep Agent (`genui_agent`) and renders. This route keeps the page's BuiltInAgent.",
    ],
  },
  {
    title: "The chart and map plugins need the page's second `main.ts`",
    body: "Step 3 prints `src/main.ts` twice (without and with `.use(GenerativeUIChart).use(GenerativeUIMap)`). The harness entry is shared, so `main.ts` here is kept verbatim but not executed; `Demo.vue` installs the same two plugins on the running app (marked `harness:`). Both entries exist in 1.87.0 (`@copilotkit/vue/v2/generative-ui/chart` and `/map`).",
  },
  {
    title: "`:generativeUI` camelCase warning is accurate",
    body: "The provider's type comment in 1.87.0 says the same: `:generative-ui` binds a different prop (`generativeUi`). App.vue uses the camelCase form as printed.",
  },
  {
    title: "Smaller defects",
    body: [
      "The sample prompt (\"Compare the Starter, Team, and Enterprise plans in a table\") names no product; with the threadId fixed, `gpt-6-luna` answered it with a clarifying question instead of a table on the first try. \"Make up three SaaS plans (Starter, Team, Enterprise) and compare them in a table\" rendered.",
      "\"Use the standard catalog\" under *Build with it* links to `/generative-ui/components/standard-catalog` — no `/vue/deepagents` prefix, so it leaves the Vue section (the unscoped page loads).",
      "App.vue's runtime URL is `http://localhost:8200/api/copilotkit`; the harness points it at this route's runtime (`/api/pages/generative-ui-components`, proxied by Vite). The `createServer(...).listen(8200)` block is replaced by the shared harness server.",
    ],
  },
];

const sources: SourceRef[] = [
  { title: "src/App.vue — Step 3 (Vue tab)", file: "frontend/src/routes/generative-ui/components/App.vue", region: "components-app" },
  { title: "server.ts — Step 2 (Vue tab), verbatim", file: "frontend/server/runtimes/generative-ui-components.ts", region: "components-runtime" },
  { title: "src/main.ts — Step 3, with the plugins (not executed)", file: "frontend/src/routes/generative-ui/components/main.ts", region: "components-main" },
  { title: "Demo.vue — harness plugin install", file: "frontend/src/routes/generative-ui/components/Demo.vue" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/components"
    :what="[
      'The quick-start of Components and surfaces: a Node runtime whose `default` agent is a TanStack-factory `BuiltInAgent`, a provider given the 69-component `standardUI` catalog through `:generativeUI`, and a `CopilotChat`. When the provider sends a catalog, the runtime adds a `render_ui` tool and a guide to the run, and the model answers with live components instead of text.',
      'This route runs the page exactly as printed — which currently fails before the model is called (see the first finding).',
    ]"
    :try-it="{
      prompts: ['Compare the Starter, Team, and Enterprise plans in a table'],
      expect: 'As printed: the user message stays alone in the chat; the run response is a single RUN_ERROR “chat() needs a threadId”. With the one-line fix (not applied) a Table surface fills in.',
      fail: 'If a table does render, the runtime file was changed from the page’s code.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
