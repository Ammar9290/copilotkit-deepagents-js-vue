<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "`flight_schema.json` is never printed",
    tone: "warn",
    body: [
      "Step 1 names the file path and points at the A2UI Composer; the only part of the schema the page shows is one `Button` (\"Button with action context\"). Without the component tree nothing renders.",
      "harness: `backend/src/a2ui/schemas/flight_schema.json` is written by this repo — a `Column` repeating a `Card` per `/flights` item, plus the page's Button verbatim. `airlineLogo` / `statusIcon` are not bound (the model invents image URLs).",
    ],
  },
  {
    title: "Backend is Python-only, and its helpers have no TypeScript counterpart",
    tone: "warn",
    body: [
      "Steps 2–3 are Python (`from copilotkit import a2ui`, `@tool`, `create_deep_agent`). `@copilotkit/sdk-js` 1.87.0 exports no `a2ui`, so there is no `load_schema` / `create_surface` / `update_components` / `update_data_model` / `render` to translate to.",
      "harness: `backend/src/a2uiFixed.ts` hand-writes those five helpers to emit v0.9 operations in the `{ \"a2ui_operations\": [...] }` envelope that `@ag-ui/a2ui-middleware` looks for in a tool result. Everything else follows the Python line for line (13-field `Flight`, `SURFACE_ID`, `search_flights`).",
      "Step 3 elides the agent with `...`; there is no prompt and no data source, so a one-line harness prompt tells the model to invent three flights.",
    ],
  },
  {
    title: "`injectA2UITool: false` contradicts the Dynamic Schema page",
    tone: "warn",
    body: "This page sets `injectA2UITool: false` and says the middleware still renders the tool's surface — verified: cards render. The Dynamic Schema page says `false` \"turns A2UI off entirely — nothing is injected and no surfaces render\". Only one can be right; with `@copilotkit/runtime` 1.87.0 it is this page (`a2ui: {}` with any non-`enabled:false` value applies the middleware).",
  },
  {
    title: "Runtime snippet: no imports, `myAgent` undefined, Next.js path",
    tone: "info",
    body: "Step 4 prints six lines titled `app/api/copilotkit/route.ts` with no `CopilotRuntime` import and an undefined `myAgent`. harness: the import and `myAgent = deepAgent(\"a2ui_fixed_agent\")` are added above the verbatim region.",
  },
  {
    title: "No Vue code; action handling defers to another page",
    tone: "info",
    body: "Nothing on the page is Vue — the demo mount is the harness's. The Book button's handling is sent to \"Advanced — Action Handlers\" (`createA2UIMessageRenderer` + `onAction`), and the page says the Python path cannot register server-side handlers. Clicking Book was not exercised here.",
  },
];

const sources: SourceRef[] = [
  { title: "Runtime — Step 4 verbatim (+ import / myAgent glue)", file: "frontend/server/runtimes/generative-ui-a2ui-fixed-schema.ts" },
  { title: "Deep Agent — TypeScript reading of the page's Python", file: "backend/src/a2uiFixed.ts", region: "fixed-schema-agent" },
  { title: "flight_schema.json — harness-authored (page prints only the Button)", file: "backend/src/a2ui/schemas/flight_schema.json" },
  { title: "apps/agent/src/a2ui_fixed_schema.py — as printed (not run)", file: "frontend/src/routes/generative-ui/a2ui/fixed-schema/printed/a2ui_fixed_schema.py" },
  { title: "apps/agent/main.py — as printed (not run)", file: "frontend/src/routes/generative-ui/a2ui/fixed-schema/printed/main.py" },
  { title: "Demo mount — harness, the page prints none", file: "frontend/src/routes/generative-ui/a2ui/fixed-schema/HarnessApp.vue" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/a2ui/fixed-schema"
    :what="[
      'A2UI where the layout is decided ahead of time: a backend tool (`search_flights`) receives flight data from the model and returns createSurface + updateComponents (from a JSON schema file) + updateDataModel. The runtime\'s A2UI middleware spots the operations in the tool result and the chat renders one card per flight at once.',
      'The runtime keeps `injectA2UITool: false` — the model never writes UI, it only fills in data.',
    ]"
    :try-it="{
      prompts: ['Find flights from SFO to JFK on Dec 3'],
      expect: 'Three bordered flight cards (airline, price, route, times, status, a blue Book button) appear together after the tool returns, then a one-sentence reply.',
      fail: 'Raw JSON in the chat: the runtime is missing `a2ui`. No cards and no tool call: the model answered in prose — ask for flights explicitly.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
