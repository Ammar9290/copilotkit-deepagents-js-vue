<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Works as printed",
    body: "`WeatherCard.vue`, `AgentExperience.vue` and `App.vue` run unchanged apart from the runtime URL and type-check clean against `@copilotkit/vue` 1.87.0. Asking for Paris weather rendered the card (\"Paris / 18° · Cloudy\") inline, followed by a one-line reply (2026-11-13).",
  },
  {
    title: "No backend on the page — and a Deep Agent needs one specific thing",
    tone: "warn",
    body: "The page prints no agent, no runtime and no backend prose. `show_weather` is a *frontend* tool; a Deep Agent only sees it if the run's frontend tools are passed to its model, i.e. `copilotkitMiddleware` from `@copilotkit/sdk-js/langgraph`. Without that the agent never calls the tool and nothing renders, silently. harness: `backend/src/toolBased.ts` = `createDeepAgent` + that middleware + a one-line prompt.",
  },
  {
    title: "Two cross-links double the `/vue` segment",
    tone: "warn",
    body: "\"tool rendering\" and \"Human-in-the-loop\" link to `/vue/deepagents/vue/generative-ui/tool-rendering` and `/vue/deepagents/vue/human-in-the-loop` — both 404 (checked 2026-11-13).",
  },
  {
    title: "Runtime URL changed: `/api/copilotkit` → `/api/pages/generative-ui-tool-based`",
    body: "The only edit to `App.vue`. `/api/copilotkit` here is the Quickstart's BuiltInAgent runtime.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/AgentExperience.vue — the page's code", file: "frontend/src/routes/generative-ui/tool-based/components/AgentExperience.vue", region: "agent-experience" },
  { title: "src/components/WeatherCard.vue — the page's code", file: "frontend/src/routes/generative-ui/tool-based/components/WeatherCard.vue", region: "weather-card" },
  { title: "src/App.vue — the page's code", file: "frontend/src/routes/generative-ui/tool-based/App.vue", region: "app" },
  { title: "Deep Agent — harness (page prints none)", file: "backend/src/toolBased.ts", region: "tool-based-agent" },
  { title: "Runtime — harness (page prints none)", file: "frontend/server/runtimes/generative-ui-tool-based.ts" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/tool-based"
    :what="[
      'A Vue component exposed to the agent as a tool: `useComponent({ name: \'show_weather\', parameters, render: WeatherCard })` registers a frontend tool whose arguments become the component\'s props. When the agent calls it, the card is drawn in the chat — no handler, no backend execution.',
    ]"
    :try-it="{
      prompts: ['What\'s the weather in Paris?'],
      expect: 'A small card — bold city name, then \'<temp>° · <condition>\' — appears in the chat, followed by a brief reply.',
      fail: 'Text only: the agent did not get the frontend tool (copilotkitMiddleware missing) or chose not to call it.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
