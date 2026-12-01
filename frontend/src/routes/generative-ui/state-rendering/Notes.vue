<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The Vue component and the agent never share a state key",
    tone: "warn",
    body: [
      "`ResearchProgress.vue` renders `status`, `draft`, `completed` and `total`. The page's agent (TypeScript and Python tabs alike) writes only `searches`. Verified 2026-11-23 on `@copilotkit/vue` 1.90.0 / `@copilotkit/sdk-js` 1.90.0 / `deepagents` 1.17.0: the run emits 190 `STATE_SNAPSHOT` events, `agent.state.searches` fills and every item is marked done, yet the component shows **Idle** and an empty progress bar from start to finish.",
      "The page's closing line promises \"the status line and the progress bar change while the agent runs, and the draft text grows\". With the page's own code, none of them do.",
    ],
  },
  {
    title: "The step that renders `searches` is React-only",
    tone: "warn",
    body: "\"Render the state in the UI\" prints `app/page.tsx` with `useAgent` from `@copilotkit/react-core/v2`. A Vue reader has no component for the state the agent actually produces.",
  },
  {
    title: "The page says Deep Agents is not supported, then shows a Deep Agent",
    body: "It opens with \"Not available for Langchain DeepAgents yet\" and links other frameworks' versions, but the Steps section prints a complete `createDeepAgent` + `stateStreamingMiddleware` agent. That agent works as printed.",
  },
  {
    title: "Three different agent names, none registered",
    body: "The Vue snippets use `researcher`, the React step uses `sample_agent`, and the page never shows a runtime registering either. This route registers both keys against the page's agent.",
  },
  {
    title: "Vue App.vue points at the Quickstart runtime",
    body: "`runtime-url=\"/api/copilotkit\"` with `agent-id=\"researcher\"`. The Quickstart's runtime registers only `default`, so following the docs in order gives an agent-not-found. Harness: runtime-url changed to this page's runtime.",
  },
  {
    title: "No layout for the chat",
    body: "`App.vue` stacks the progress section and `CopilotChat` with no height, so the chat grows the page instead of filling a panel.",
  },
  {
    title: "Page changed since the first snapshot",
    body: "Between 2026-11-13 and 2026-11-23 the page swapped a Python `create_agent` writing a `document` key for the Deep Agent writing `searches`. Both versions mismatch the Vue component.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/ResearchProgress.vue — the page's code", file: "frontend/src/routes/generative-ui/state-rendering/src/components/ResearchProgress.vue", region: "research-progress" },
  { title: "src/App.vue — the page's code (runtime-url changed)", file: "frontend/src/routes/generative-ui/state-rendering/src/App.vue", region: "app" },
  { title: "agent.ts — the page's TypeScript Deep Agent, verbatim", file: "backend/src/stateRendering.ts", region: "agent" },
  { title: "Runtime", file: "frontend/server/runtimes/generative-ui-state-rendering.ts" },
  { title: "Harness raw-state panel (not the page's)", file: "frontend/src/routes/generative-ui/state-rendering/RawStatePanel.vue" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/state-rendering"
    :what="[
      'Rendering an agent\'s live state in your own component while it runs. The agent streams a tool argument (`searches`) into state with `stateStreamingMiddleware`, and a Vue component reads `agent.state` through `useAgent` with `OnStateChanged` updates.',
      'The demo runs the page\'s Vue code and its TypeScript Deep Agent unchanged. A dashed harness panel underneath shows the raw state, so you can see what arrives versus what the page\'s component displays.',
    ]"
    :try-it="{
      prompts: ['Research the history of Vue.js: plan 3 searches and mark them done as you go.'],
      expect: 'Per the page: the status line, progress bar and draft update live. What actually happens: the harness panel fills with ⏳/✅ searches while the page\'s component stays on Idle.',
      fail: 'Harness panel empty too: the agent never called report_research_progress, or LangGraph (:8612) is not serving state_rendering_agent.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
