<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The Vue component reads `document`; the page's agent streams `searches`",
    tone: "warn",
    body: [
      "`StreamingDocument.vue` renders `state.document` from agent `writer`. The page's only backend (TypeScript and Python tabs) maps `report_research_progress.searches` → `state.searches` and never writes `document`. Verified 2026-11-23 on `@copilotkit/vue` 1.90.0 / `@copilotkit/sdk-js` 1.90.0 / `deepagents` 1.17.0: 27 `STATE_SNAPSHOT` events, `searches` fills and every item is marked done, no `document` key in any snapshot — the component shows **\"Waiting for a draft…\"** from start to finish.",
      "The page's closing line — \"The LIVE badge shows, and the text grows while the agent writes\" — does not happen with the page's own code. The drafted text arrives as an ordinary chat message instead.",
    ],
  },
  {
    title: "\"The sample below is the LangGraph (Python) version\" — there is no sample below",
    tone: "warn",
    body: "After the Steps the page says the next sample is the LangGraph Python version and that \"the state key must exist in your agent state (`document` in this example)\". No such sample follows; the next code block is the Vue component. The `document`-based backend the Vue code was written for is not on the page.",
  },
  {
    title: "The step that renders `searches` is React-only",
    tone: "warn",
    body: "\"Render the state in the UI\" prints `app/page.tsx` with `useAgent` from `@copilotkit/react-core/v2` and agent `sample_agent`. A Vue reader has no component for the state the agent actually produces.",
  },
  {
    title: "The page says Deep Agents is not supported, then shows a Deep Agent",
    body: "It opens with \"Not available for Langchain DeepAgents yet\", but the Steps print a complete `createDeepAgent` + `stateStreamingMiddleware` agent. That agent works as printed.",
  },
  {
    title: "Three agent names, none registered",
    body: "Vue uses `writer`, the React step uses `sample_agent`, and the page shows no runtime registering either. This route registers both (plus `default`) against the page's agent.",
  },
  {
    title: "App.vue points at the Quickstart runtime",
    body: "`runtime-url=\"/api/copilotkit\"` with `agent-id=\"writer\"`; the Quickstart runtime registers only `default`. Harness: runtime-url changed to this page's runtime.",
  },
  {
    title: "The model sometimes streams a malformed partial tool call",
    body: "In a raw run, one streamed message carried `invalid_tool_calls: [{ args: \"document\", error: \"Malformed args.\" }]` — the model reaching for a `document` argument the tool doesn't have. Not visible in the UI.",
  },
  {
    title: "Identical to State Rendering's backend",
    body: "The agent.ts here is byte-for-byte the one on [State Rendering](/generative-ui/state-rendering), and both pages' Vue components read keys it never writes (`document` here, `status`/`draft`/`completed`/`total` there).",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/StreamingDocument.vue — the page's code", file: "frontend/src/routes/shared-state/streaming/src/components/StreamingDocument.vue", region: "streaming-document" },
  { title: "src/App.vue — the page's code (runtime-url changed)", file: "frontend/src/routes/shared-state/streaming/src/App.vue", region: "app" },
  { title: "agent.ts — the page's TypeScript Deep Agent, verbatim", file: "backend/src/stateStreaming.ts", region: "agent" },
  { title: "Runtime", file: "frontend/server/runtimes/shared-state-streaming.ts" },
  { title: "Harness raw-state panel (not the page's)", file: "frontend/src/routes/shared-state/streaming/RawStatePanel.vue" },
];
</script>

<template>
  <RouteNotes
    path="/shared-state/streaming"
    :what="[
      'Streaming one tool argument into agent state while the model is still writing it, so the UI can show the value growing. The agent maps `report_research_progress.searches` into `state.searches` with `stateStreamingMiddleware`; a Vue component subscribes with `useAgent` + `OnStateChanged` / `OnRunStatusChanged`.',
      'The demo runs the page\'s Vue code and TypeScript Deep Agent unchanged. A dashed harness panel shows the raw state, so you can see what streams versus what the page\'s component displays.',
    ]"
    :try-it="{
      prompts: ['Research tide pools: plan 3 searches and mark them done as you go, then draft a short document.'],
      expect: 'Per the page: a LIVE badge and the document text growing. What actually happens: the harness panel fills with ⏳/✅ searches; the page\'s component stays on Waiting for a draft…, and the draft arrives as a normal chat reply.',
      fail: 'Harness panel empty too: the agent never called report_research_progress, or LangGraph (:8612) is not serving state_streaming_agent.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
