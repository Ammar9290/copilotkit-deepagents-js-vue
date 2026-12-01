<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Frontend reads `city`, backend sends `location` — the card's heading is blank",
    tone: "warn",
    body: [
      "The Vue renderer declares `parameters: z.object({ city: z.string() })` and prints `parameters.city`; the page's own backend tool is `get_weather(location: str)`. The arguments that arrive are `{ location: \"Tokyo\" }`, so while running the card reads \"Checking …\" and when complete the `<strong>` is empty — only the `<pre>` with the raw result dict shows (verified 2026-11-13).",
      "Zod does not catch it: render-time arguments are not validated against `parameters`.",
    ],
  },
  {
    title: "`WeatherToolCard` does not type-check as a `useRenderTool` renderer",
    tone: "warn",
    body: "vue-tsc on `AgentExperience.vue`: `TS2769: No overload matches this call … is missing the following properties from type 'RenderToolCompleteProps<…>': name, toolCallId`. The page's `defineProps` omits `name` and `toolCallId`, which `RenderToolProps` in `@copilotkit/vue` 1.87.0 requires. It renders anyway.",
  },
  {
    title: "Three files share one name; two snippets reference undefined identifiers",
    tone: "info",
    body: [
      "`src/components/AgentExperience.vue` is printed three times (zero-config, catch-all one-liner, per-tool). The demo uses the last; the first is kept unmounted as `AgentExperience.zero-config.vue`.",
      "The catch-all line uses `BrandedToolCard`, and the deps example `useRenderTool({ name: \"get_weather\", parameters, render: WeatherToolCard }, [locale])` uses `parameters` and `locale` — none are defined anywhere on the page.",
    ],
  },
  {
    title: "Backend is Python-only and truncated",
    tone: "warn",
    body: [
      "`src/agents/tool_rendering_agent.py` stops after `get_weather`: no `create_agent(...)` call, no flight/stock/d20 tools although its SYSTEM_PROMPT names them, and imports (`before_model`, `ChatOpenAI`, `CopilotKitMiddleware`, …) that are never used. It builds with `create_agent`, not `create_deep_agent`, and a `<!-- setup skipped: tool-rendering-setup is not bundled for deepagents -->` comment leaked into the markdown.",
      "harness: `backend/src/toolRendering.ts` is the TypeScript reading of what is printed — the same `get_weather(location)` and prompt on a Deep Agent.",
    ],
  },
  {
    title: "Runtime URL changed: `/api/copilotkit` → `/api/pages/generative-ui-tool-rendering`",
    body: "The only edit to `App.vue`; the page prints no runtime at all.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/AgentExperience.vue — the page's per-tool version", file: "frontend/src/routes/generative-ui/tool-rendering/components/AgentExperience.vue", region: "agent-experience" },
  { title: "src/components/WeatherToolCard.vue — the page's code", file: "frontend/src/routes/generative-ui/tool-rendering/components/WeatherToolCard.vue", region: "weather-tool-card" },
  { title: "src/App.vue — the page's code", file: "frontend/src/routes/generative-ui/tool-rendering/App.vue", region: "app" },
  { title: "src/components/AgentExperience.vue — the page's zero-config version (not mounted)", file: "frontend/src/routes/generative-ui/tool-rendering/components/AgentExperience.zero-config.vue", region: "agent-experience-zero-config" },
  { title: "Deep Agent — TypeScript reading of the page's Python", file: "backend/src/toolRendering.ts", region: "tool-rendering-agent" },
  { title: "tool_rendering_agent.py — as printed (not run)", file: "frontend/src/routes/generative-ui/tool-rendering/printed/tool_rendering_agent.py" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/tool-rendering"
    :what="[
      'Drawing the agent\'s backend tool calls with your own Vue components: `useRenderTool({ name: \'get_weather\', parameters, render })` claims one tool, `useDefaultRenderTool()` catches every other call with the built-in status card.',
      'The renderer gets the streamed arguments, a `status` (inProgress → executing → complete) and, at the end, the tool\'s result string.',
    ]"
    :try-it="{
      prompts: ['What\'s the weather in Tokyo?'],
      expect: 'Partial: a \'Checking …\' line while running, then a card whose bold city line is EMPTY above a `<pre>` with the result dict (city, temperature 68, humidity…), then a one-line summary.',
      fail: 'No card at all, just text: the per-tool renderer did not register (check the console) or the model skipped the tool.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
