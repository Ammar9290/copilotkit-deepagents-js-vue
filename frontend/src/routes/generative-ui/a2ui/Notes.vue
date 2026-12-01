<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The Setup snippet declares `const runtime` twice",
    tone: "warn",
    body: [
      "Both the \"Simple\" and the \"Or customise\" forms sit in one code block, each as `const runtime = new CopilotRuntime(...)`. Pasted as one file it does not compile: `TS2451: Cannot redeclare block-scoped variable 'runtime'` (and as plain JS it is a SyntaxError). Kept verbatim in `server/runtimes/_generative-ui-a2ui.doc.ts`, which the runtime composer skips; the live runtime uses only the second form.",
      "`myAgent` is never defined anywhere on the page (`TS2304`). Harness glue binds it to the Dynamic Schema Deep Agent (`a2ui_dynamic_agent`), because the live form sets `injectA2UITool: true`.",
    ],
  },
  {
    title: "No Vue code at all on a Vue page",
    tone: "warn",
    body: "The page's only frontend guidance is the runtime option; it never shows (or names) the Vue side. In `@copilotkit/vue` 1.87.0 `CopilotKitProvider` reads `a2uiEnabled` from the runtime's `/info` and mounts the A2UI renderer itself, so a plain `<CopilotChat />` is enough — but the reader has to discover that. The demo's `HarnessApp.vue` is the harness's own minimal mount.",
  },
  {
    title: "Next.js path for the runtime file",
    tone: "info",
    body: "The snippet is titled `app/api/copilotkit/[[...slug]]/route.ts`, a Next.js App Router path. A Vue reader following the Quickstart has a Node `server.ts` with `createCopilotNodeListener`; the page does not say where the option goes in that setup.",
  },
  {
    title: "Helpers are Python-only",
    tone: "warn",
    body: "\"How it works\" shows `from copilotkit import a2ui` (`create_surface`, `update_components`, `update_data_model`, `render`). `@copilotkit/sdk-js` 1.87.0 has no `a2ui` export (its root exports only `getForwardedHeaders` / `withForwardedHeaders`), so a TypeScript Deep Agent has no equivalent to call. See the Fixed Schema route for the hand-written stand-in.",
  },
  {
    title: "\"Fixed Schema (Streaming)\" links to the non-streaming page",
    tone: "info",
    body: "The approaches list and the comparison table describe a streaming fixed-schema variant, but its link points at `./fixed-schema`, which documents only the all-at-once tool result. No page in this section shows the streaming variant.",
  },
  {
    title: "The model does not always draw",
    tone: "info",
    body: "With the dynamic agent, \"Show me a KPI dashboard for a SaaS startup\" was answered once as a markdown list with no `generate_a2ui` call (2026-11-13). A layout-shaped prompt (\"Draw a card layout comparing three pricing plans…\") rendered a surface each time.",
  },
];

const sources: SourceRef[] = [
  { title: "Runtime — as printed (not loaded)", file: "frontend/server/runtimes/_generative-ui-a2ui.doc.ts", region: "a2ui-overview-doc", description: "TS2451 + TS2304 exactly as on the page." },
  { title: "Runtime — what runs (second form + glue)", file: "frontend/server/runtimes/generative-ui-a2ui.ts" },
  { title: "Python helpers — as printed (not run)", file: "frontend/src/routes/generative-ui/a2ui/printed/a2ui_helpers.py" },
  { title: "Demo mount — harness, the page prints none", file: "frontend/src/routes/generative-ui/a2ui/HarnessApp.vue" },
  { title: "Deep Agent — a2ui_dynamic_agent (TS reading of the Dynamic Schema page's Python)", file: "backend/src/a2uiDynamic.ts", region: "dynamic-agent" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/a2ui"
    :what="[
      'Turning on A2UI in the Copilot Runtime with the `a2ui` option. With `injectA2UITool: true` the runtime hands the agent a UI-drawing tool; the A2UI middleware turns the result into `a2ui-surface` activity messages that the chat renders as cards, buttons and lists.',
      'The demo runs the page\'s \'customise\' form against the Dynamic Schema Deep Agent, so a layout-shaped request comes back as a rendered surface rather than text.',
    ]"
    :try-it="{
      prompts: ['Draw a card layout comparing three pricing plans: Free, Pro and Team', 'Show me a KPI dashboard for a SaaS startup'],
      expect: 'A short \'Generating UI…\' placeholder, then bordered cards (with Select buttons for the pricing prompt) above a one-line reply.',
      fail: 'Only markdown text: the model skipped `generate_a2ui` (retry with a layout-shaped prompt) or the runtime lost its `a2ui` option — GET /api/pages/generative-ui-a2ui/info should show `a2uiEnabled: true`.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
