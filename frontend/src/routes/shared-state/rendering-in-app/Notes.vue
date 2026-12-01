<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Canvas renders and follows the agent's writes",
    body: [
      "Canvas.vue and App.vue are unchanged on the current page (re-diffed 2026-11-23) and are in the route verbatim. On load the `watchEffect` seeds `title` and `items`, and the canvas shows \"Project launch\" and two items before any run.",
      "The page now names its own check: ask the agent to mark the prototype item as done. Verified 2026-11-23 (`@copilotkit/vue` 1.90.0): before, `Build a prototype` has `data-done=\"false\"`; after \"Mark the prototype item as done.\" it has `data-done=\"true\"`, no reload. (The agent's reply oddly said the item was \"already marked as done\".)",
    ],
  },
  {
    title: "`done` is never visible",
    tone: "warn",
    body: "The template puts `done` only in a `data-done` attribute and the page ships no CSS for it (nor for `.canvas` or `.app-shell`). The page's own check is phrased in terms of that attribute; on screen nothing changes. `app-shell` is an unstyled block, so the canvas sits above the chat rather than beside it as the page describes.",
  },
  {
    title: "\"Writing back from the main view\" is a loose function wired to nothing",
    tone: "warn",
    body: [
      "`toggleItem(id)` is printed as a bare `ts` block with no file name — not inside Canvas.vue and not bound to any element (Canvas.vue's template has no `@click`). The route keeps it verbatim as `toggle-item.snippet.ts`, which nothing imports, exactly as the page wires it: to nothing.",
      "As a standalone file it does not compile (vue-tsc): `toggle-item.snippet.ts(8,24): error TS2304: Cannot find name 'agent'.`, then `(14,21): error TS2339: Property 'items' does not exist on type 'Partial<CanvasState>'.` and `(14,39): error TS7006: Parameter 'item' implicitly has an 'any' type.` The page's `CanvasState` type lives only inside Canvas.vue's `<script setup>`; outside it the name silently resolves to the DOM lib's unrelated `CanvasState` (the 2D-canvas save/restore mixin). The page never says to paste the function into Canvas.vue.",
    ],
  },
  {
    title: "No backend; \"define it in the shared-state setup for that framework\" points at nothing",
    tone: "warn",
    body: [
      "The page prints no agent and defers backend-owned initial state to a framework setup it does not show.",
      "`backend/src/renderingInApp.ts` (harness) declares `title` and `items` with `zodState` (without it the keys are dropped from STATE_SNAPSHOT) and an `update_canvas` tool, plus a `wrapModelCall` that shows the model the current canvas.",
    ],
  },
  {
    title: "Links leave the Deep Agents docs; one goes to LangGraph Python",
    tone: "warn",
    body: [
      "The old doubled-`/vue` links are fixed, but the new ones drop `/deepagents`: \"Shared state\" and \"Shared State\" → `/vue/shared-state`, which resolves to a different (framework-neutral) page than `/vue/deepagents/shared-state`; \"Agent read-only context\" → `/vue/shared-state/agent-readonly` (same content as the Deep Agents one).",
      "\"streamed update\" → `/vue/shared-state/streaming`: the `.md` returns **404**, and the HTML page redirects to `/vue/langgraph-python/shared-state/streaming` — a LangGraph Python page. The `useAgent` reference link works.",
    ],
  },
  {
    title: "runtime-url changed to /api/pages/shared-state-rendering-in-app (harness)",
    body: "The only edit to App.vue. The runtime registers the agent as `default`, which is what `useAgent()` with no id and the plain `<CopilotChat />` both resolve.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/Canvas.vue — verbatim", file: "frontend/src/routes/shared-state/rendering-in-app/components/Canvas.vue", region: "canvas" },
  { title: "src/App.vue — verbatim except runtime-url", file: "frontend/src/routes/shared-state/rendering-in-app/App.vue", region: "app" },
  { title: "toggleItem — the page's loose ts block, verbatim (not wired to anything, as on the page)", file: "frontend/src/routes/shared-state/rendering-in-app/toggle-item.snippet.ts", region: "toggle-item" },
  { title: "Deep Agent (harness — the page prints none)", file: "backend/src/renderingInApp.ts", region: "agent" },
  { title: "Runtime (harness)", file: "frontend/server/runtimes/shared-state-rendering-in-app.ts" },
];
</script>

<template>
  <RouteNotes
    path="/shared-state/rendering-in-app"
    :what="[
      'Agent state rendered in the main view rather than in the chat: `Canvas.vue` calls `useAgent()` on the default agent, seeds missing fields from a UI-owned `initialState`, and renders `title` and `items`. The chat is just a second consumer of the same agent.',
      'The page\'s write-back function `toggleItem` is kept as a separate, unwired file, because the page prints it without saying where it goes.',
    ]"
    :try-it="{
      prompts: ['Mark the prototype item as done.', 'Rename the project to Beta launch and add an item “Write launch blog post”.', 'Remove the research item.'],
      expect: 'The heading and list above the chat change after each run. Done flags change only in the `data-done` attribute (inspect the DOM) — see findings.',
      fail: 'The canvas never changes: state keys are not declared on the agent, or the agent described the change instead of calling update_canvas.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
