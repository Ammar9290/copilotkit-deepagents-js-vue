<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Two snippets claim the same file, and the second does not stand alone",
    tone: "warn",
    body: [
      "\"Reading agent state\" and \"Writing agent state\" are both titled `src/components/SharedWorkspace.vue`. The second has its own `<script setup>` and `<template>` and uses `agent` and `WorkspaceState` without declaring them. An SFC holds one of each block, so a reader who pastes it as shown gets either a compile error or a file that overwrites the first.",
      "The route merges them (snippet 1 verbatim, `setTone` and its button appended — marked `harness:`).",
    ],
  },
  {
    title: "No Deep Agent backend — the only backend is Python, for a different feature",
    tone: "warn",
    body: [
      "The setup section is replaced by `setup skipped: shared-state-setup is not bundled for deepagents`. The single backend snippet is a Python `create_agent` (not `createDeepAgent`) with `StateStreamingMiddleware` and a `document` key — it belongs to state streaming, not to the `notes` / `preferences` this page's Vue code reads and writes.",
      "`backend/src/sharedState.ts` is written to the Vue code's contract: `notes` and `preferences` declared with `zodState` on a middleware, and a `set_notes` tool that returns a `Command` updating `notes`.",
    ],
  },
  {
    title: "\"The agent reads it back on its next turn\" — not without extra code",
    tone: "warn",
    body: [
      "`setState` does reach the thread state (verified: the next run's STATE_SNAPSHOT carries `preferences.tone`). But nothing shows it to the model. Measured 2026-11-13 with the graph's `wrapModelCall` disabled: state `{ preferences: { tone: \"pirate\" } }`, prompt \"What tone do I prefer… if you cannot see it say NOT VISIBLE\" → `NOT VISIBLE`.",
      "The route adds a `wrapModelCall` on the state middleware that appends the current state to the system prompt (marked `harness:`). With it, after clicking the button the agent answers \"Your preferred tone is concise.\"",
    ],
  },
  {
    title: "State keys must be declared on the agent, or they never reach agent.state",
    body: "The page treats `agent.state` as a plain object the agent fills. For a LangGraph Deep Agent, a key not declared on the state schema is dropped from STATE_SNAPSHOT. The route declares both keys with `zodState` from `@copilotkit/sdk-js/langgraph`; the page never mentions it.",
  },
  {
    title: "Agent id `workspace` must exist on the runtime",
    body: "App.vue uses `<CopilotChat agent-id=\"workspace\" />` and `useAgent({ agentId: \"workspace\" })`, so the runtime registers the agent under `workspace` (no `default`). The page shows no runtime, so the reader has to infer the key.",
  },
  {
    title: "Python snippet references a React hook",
    body: "The streaming snippet's comment explains its key naming via \"the frontend `usePredictStateSubscription` hook\" — a React-only name; the Vue package exports no such composable.",
  },
  {
    title: "Links that double `/vue` return 404",
    tone: "warn",
    body: "\"Render agent state in your app\" (`/vue/deepagents/vue/shared-state/rendering-in-app`) and \"State streaming\" (`/vue/deepagents/vue/shared-state/streaming`) both 404; the same pages without the extra `/vue` return 200.",
  },
  {
    title: "Agent → UI works",
    body: "Verified: \"Add three notes: draft Q3 plan, email Dana, book venue\" → `set_notes` runs, and the three notes render in the list above the chat.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/SharedWorkspace.vue — the two snippets merged", file: "frontend/src/routes/shared-state/components/SharedWorkspace.vue", region: "shared-workspace" },
  { title: "src/App.vue — verbatim except runtime-url", file: "frontend/src/routes/shared-state/App.vue", region: "app" },
  { title: "Deep Agent (harness — the page prints a Python streaming agent only)", file: "backend/src/sharedState.ts", region: "agent" },
  { title: "Runtime (harness) — registers `workspace`", file: "frontend/server/runtimes/shared-state.ts" },
];
</script>

<template>
  <RouteNotes
    path="/shared-state"
    :what="[
      'Two-way state between a Vue component and the agent. `useAgent({ agentId: \'workspace\', updates: [OnStateChanged] })` re-renders when the agent writes `notes`; `agent.setState(...)` writes `preferences.tone` from a button, and the agent picks it up on its next run.',
    ]"
    :try-it="{
      prompts: ['Add three notes: draft Q3 plan, email Dana, book venue.', '(click “Prefer concise answers”) What tone do I prefer?', 'Remove the note about Dana.'],
      expect: 'Notes appear above the chat as the agent calls set_notes; after the click, the agent reports the concise tone.',
      fail: 'Notes stay empty: the keys are not declared on the agent\'s state schema. The agent cannot name the tone: nothing feeds state into the prompt.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
