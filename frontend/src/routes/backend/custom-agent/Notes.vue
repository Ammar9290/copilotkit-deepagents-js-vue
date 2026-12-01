<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "All three Quick Start files fail to load",
    tone: "warn",
    body: "Each imports `createCopilotRuntimeHandler` but calls `createCopilotEndpoint` → `ReferenceError: createCopilotEndpoint is not defined` (vue/tsc: `Cannot find name 'createCopilotEndpoint'`). `createCopilotEndpoint` does exist in `@copilotkit/runtime/v2` 1.87.0 — as the deprecated Hono alias the Runtime endpoints page lists — but it is not imported, and its `export default` of a Hono app has no meaning in a Vue/Vite project.",
  },
  {
    title: "TanStack AI snippets fail on the installed @tanstack/ai",
    tone: "warn",
    body: "Every TanStack example that uses OpenAI runs into `RUN_ERROR \"chat() needs a threadId. Pass a non-empty string, for example the id of the conversation.\"` (`@tanstack/ai` 1.x as installed here); tsc flags the same `chat({...})` calls, and `thinking` is not a known `modelOptions` key for `anthropicText`. The page pins no TanStack version.",
  },
  {
    title: "AI SDK context/state example is rejected by the installed `ai`",
    tone: "warn",
    body: "`messages.unshift({ role: \"system\", … })` → `RUN_ERROR \"Invalid prompt: System messages are not allowed in the prompt or messages fields. Use the instructions option instead.\"` with the app's `ai` 7.x. The page pins no `ai` version here (the Model Selection page says the runtime is on AI SDK 6). In \"With Tools\", tsc also reports that the runtime's `ToolSet` (its nested `ai` 6) is not assignable to the app's.",
  },
  {
    title: "What works (2026-11-13)",
    body: "`default` = \"With Tools — AI SDK\": streams reasoning + text on `gpt-6-luna` via the app's own `ai`/`@ai-sdk/openai` (no frontend tools are registered, so no tool call). \"With forwardedProps — AI SDK\" streams too. \"With Tools — Custom\" emits its scripted `getWeather` call and the canned San Francisco answer. Both Anthropic reasoning examples fail on the missing `ANTHROPIC_API_KEY` (`Anthropic API key is missing…` / `ANTHROPIC_AUTH_TOKEN, ANTHROPIC_OAUTH_TOKEN, and ANTHROPIC_API_KEY are not set…`).",
  },
  {
    title: "The forwardedProps frontend snippet is missing",
    body: "\"Forward those preferences from the frontend provider:\" is followed by nothing on the Vue page. The Vue prop is `CopilotKitProvider`'s `properties` — the page never says so.",
  },
  {
    title: "Other page defects",
    body: [
      "The `BuiltInAgentFactoryContext` interface printed on the page omits `interrupt`, which 1.87.0's `AgentFactoryContext` has. The async-factory example (`openai(\"gpt-6-luna\", { apiKey })`, `...`) is not valid code and is not loaded.",
      "\"Using BuiltInAgent without a custom factory?\" links to `/vue/deepagents/advanced-configuration#provider-specific-options`, which is the soft-404 shell; the page lives at `/advanced-configuration`.",
      "The \"Custom\" Quick Start fetches `https://your-llm-api.com/chat`, a placeholder.",
    ],
  },
];

const sources: SourceRef[] = [
  { title: "Quick Start — AI SDK (fails to load)", file: "frontend/server/pages/backend-custom-agent/copilotkit.aisdk.ts" },
  { title: "With Tools — AI SDK (default)", file: "frontend/server/pages/backend-custom-agent/tools.aisdk.ts" },
  { title: "With Tools — TanStack AI", file: "frontend/server/pages/backend-custom-agent/tools.tanstack.ts" },
  { title: "With Tools — Custom", file: "frontend/server/pages/backend-custom-agent/tools.custom.ts" },
  { title: "With System Prompt, Context, and State — AI SDK", file: "frontend/server/pages/backend-custom-agent/context.aisdk.ts" },
  { title: "With forwardedProps — AI SDK", file: "frontend/server/pages/backend-custom-agent/props.aisdk.ts" },
  { title: "The page runtime (harness)", file: "frontend/server/runtimes/backend-custom-agent.ts" },
];
</script>

<template>
  <RouteNotes
    path="/backend/custom-agent"
    :what="[
      '`BuiltInAgent` factory mode: instead of a model string, a `factory` that makes the LLM call itself — with the AI SDK (`streamText`), TanStack AI (`chat`), or a generator that yields AG-UI events — while CopilotKit adds the run lifecycle and stream conversion.',
      'Every example on the page is registered as its own agent; the strip lists the three Quick Start files that cannot load.',
    ]"
    :try-it="{
      prompts: ['What is the weather in Paris? One sentence.'],
      expect: 'default (AI SDK) answers from gpt-6-luna; “With Tools (Custom)” always answers with the scripted San Francisco weather. TanStack, Context/State (AI SDK) and Reasoning agents show the errors listed below in the red strip.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
