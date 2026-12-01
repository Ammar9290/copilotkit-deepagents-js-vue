<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Works with a Deep Agent (2026-11-13)",
    body: [
      "With the page's `src/App.vue` (`transport: 'markdown'`), the run carries the two context entries the page describes and no `render_ui` tool. `markdown_mode_agent` (Deep Agent + `copilotkitMiddleware`, which appends context entries to the system prompt) replies with a sentence and an ```a2ui block; the chat renders it as a live Slider bound to a seat count and a price that recomputes in the browser.",
    ],
  },
  {
    title: "No TypeScript/Deep Agent guidance",
    tone: "warn",
    body: "\"The built-in agent puts the context entries into its system prompt. For a LangGraph **Python** agent, add `CopilotKitMiddleware`.\" A TypeScript Deep Agent needs `copilotkitMiddleware` from `@copilotkit/sdk-js/langgraph`; the page never says so. The \"Build your own prompt\" example is Python only.",
  },
  {
    title: "`src/App.vue` renders only `<slot />`",
    body: "As a root component, an App whose template is just the provider around `<slot />` renders nothing; the page prints no chat for this path. The demo passes a `CopilotChat` into the slot (harness).",
  },
  {
    title: "Not exercised",
    body: [
      "`sendContext: false` (an unclosed opening tag), `includeCatalog` and the `forwardedProps.copilotkit.ui` shape: they target a backend that builds its own prompt, and the page shows that backend only in Python.",
      "The `message-renderer` slot + `<MarkdownSurfaces :content :message-id>` advice has no code. `MarkdownSurfaces` is exported from `@copilotkit/vue/v2/generative-ui` in 1.87.0.",
      "Page targets (```` ```a2ui target=featured ````) — no target is mounted in this demo.",
    ],
  },
  {
    title: "Other content",
    body: [
      "\"The v1 chat\" section describes `@copilotkit/react-ui` and the React `<CopilotKit>` provider on a Vue page.",
      "The closing pointer runs `examples/v2/a2ui-markdown` \"with the built-in agent or the LangGraph Python agent\" — no Vue or TypeScript example.",
    ],
  },
];

const sources: SourceRef[] = [
  { title: "src/App.vue — verbatim (runtime URL)", file: "frontend/src/routes/generative-ui/components/markdown-mode/src/App.vue" },
  { title: "Demo.vue — the chat in the slot (harness)", file: "frontend/src/routes/generative-ui/components/markdown-mode/Demo.vue" },
  { title: "Runtime — markdown_mode_agent as default", file: "frontend/server/runtimes/generative-ui-components-markdown-mode.ts", region: "runtime" },
  { title: "markdown_mode_agent — the Deep Agent (repo-authored)", file: "backend/src/markdownMode.ts", region: "markdown-mode-agent" },
];

const what = [
  "The markdown transport: no tool call. The provider sends a compact component schema and a writing guide as context entries; the agent writes A2UI operations, one per line, inside ```a2ui code blocks in its reply; the chat swaps each block for a live surface and renders the rest as markdown.",
  "The demo runs the page's `src/App.vue` with a chat in its slot, against a Deep Agent that has no tools at all.",
];
const tryIt = {
  prompts: ["Give me a plan estimator I can play with: a seats slider and the monthly price at $29 per seat"],
  expect: "A short sentence, then a Seats slider and a price (US$29.00 at 1 seat) inside the reply. Dragging the slider updates the price with no new run.",
  fail: "A raw ```a2ui code block: the provider did not get `transport: 'markdown'` (camelCase `:generativeUI`).",
};
</script>

<template>
  <RouteNotes path="/generative-ui/components/markdown-mode" :what="what" :try-it="tryIt" :findings="findings" :sources="sources" />
</template>
