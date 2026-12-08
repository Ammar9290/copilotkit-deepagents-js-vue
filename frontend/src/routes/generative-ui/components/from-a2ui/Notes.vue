<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const B = "frontend/src/routes/generative-ui/components/from-a2ui/src";

const findings: Finding[] = [
  {
    title: "The Vue \"After\" catalog has undefined names",
    tone: "warn",
    body: "`z`, `Airport` and `Arrow` are never imported or defined (vue-tsc: TS2304 ×5). The page says \"your renderers stay as they are\", but a Vue reader has no renderers to keep: the Vue tab of \"Convert a custom catalog\" says `@copilotkit/vue` has no way to build a custom v0.9 catalog. `src/app-ui.ts` adds the three imports (marked harness); `Airport.vue` and `Arrow.vue` are harness-written.",
  },
  {
    title: "Works only after the imports (harness evidence, not mounted)",
    body: [
      "\"Show my flight from SFO to JFK with the Airport and Arrow components in a row\" → `render_ui` builds a standard `Row` (from `extends: [standardUI]`) holding Airport, Arrow, Airport — custom and standard components in one surface, `catalogId: acme/flights@1`.",
      "`Arrow` with no `props` schema is accepted by the types and at runtime.",
      "The runtime is the page's \"Runtime, after\" verbatim (`new CopilotRuntime({ agents })`, `agents` defined by the harness). No `a2ui` option is needed — the run gets `render_ui` because it carries a catalog.",
      "One earlier run showed \"Part of this UI couldn't be shown.\" while the shared runtime was restarting (other routes being added); a clean rerun rendered.",
    ],
  },
  {
    title: "Most of the page is React-only",
    body: "\"Use 1.0 with the React a2ui renderer\" (`basicCatalogV1`, `createCatalog`, `DynamicStringSchemaV1`…) is React code from `@copilotkit/a2ui-renderer` with `<CopilotKit>`; nothing there applies to `@copilotkit/vue`. The Vue \"Before\" uses `vueBasicCatalog`, which 1.87.0 does export from `@copilotkit/vue/v2`. The Before path was not run — it needs the a2ui runtime option the page tells you to delete.",
  },
  {
    title: "Fragments and links",
    body: [
      "Before and After are both unclosed opening tags; `Before.vue`/`After.vue` close them (harness).",
      "Links to the standard catalog (`/generative-ui/components/standard-catalog`, `…#replace-a-component`) have no `/vue/deepagents` prefix.",
    ],
  },
];

const sources: SourceRef[] = [
  { title: "src/After.vue — \"After\" provider line (closed by the harness)", file: `${B}/After.vue` },
  { title: "src/app-ui.after.ts — the \"After\" catalog, verbatim (mounted by the demo)", file: `${B}/app-ui.after.ts` },
  { title: "src/app-ui.ts — the same + 3 harness imports (evidence, not mounted)", file: `${B}/app-ui.ts` },
  { title: "src/components/Airport.vue — harness", file: `${B}/components/Airport.vue` },
  { title: "src/components/Arrow.vue — harness", file: `${B}/components/Arrow.vue` },
  { title: "src/Before.vue — \"Before\" provider line (not mounted)", file: `${B}/Before.vue` },
  { title: "Runtime — \"Runtime, after\" verbatim", file: "frontend/server/runtimes/generative-ui-components-from-a2ui.ts", region: "runtime-after" },
];

const what = [
  "Migrating from the `a2ui` provider option (A2UI v0.9 catalog + runtime a2ui middleware) to components and surfaces: the provider takes `:generativeUI=\"{ ui }\"`, the catalog becomes one `createGenerativeUI` entry per component with plain prop types, and the runtime needs no A2UI option.",
  "The demo runs the \"After\" side as printed (2026-12-08, the React docs page's Vue tab): it fails to load with `ReferenceError: Airport is not defined` (FINDINGS.md #6).",
];
const tryIt = {
  prompts: ["Show my flight from SFO (San Francisco) to JFK (New York) with the Airport and Arrow components in a row"],
  expect: "As printed: the demo fails to load (ReferenceError: Airport is not defined). With src/app-ui.ts: a Row with an SFO airport card, an arrow and a JFK airport card.",
  fail: "“Part of this UI couldn't be shown”: check that the runtime is up (`/health`) and ask again.",
};
</script>

<template>
  <RouteNotes path="/generative-ui/components/from-a2ui" :what="what" :try-it="tryIt" :findings="findings" :sources="sources" />
</template>
