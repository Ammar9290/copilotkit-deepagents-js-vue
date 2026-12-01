<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Not reachable from the Vue + Deep Agents docs",
    tone: "warn",
    body: "Served only at `/model-selection`; `/vue/deepagents/model-selection` is the soft-404 shell.",
  },
  {
    title: "Every AI SDK model instance fails with the @ai-sdk/openai this repo has installed",
    tone: "warn",
    body: [
      "`createOpenAI(...)` comes from the app's own `@ai-sdk/openai`, which here is **4.x** (paired with `ai` 7.x), while `@copilotkit/runtime` 1.87.0 runs its own nested `ai` 6. The run fails: `RUN_ERROR \"Unsupported model version v4 for provider \\\"openai.responses\\\" and model \\\"my-fine-tuned-model\\\". AI SDK 5 only supports models that implement specification version \\\"v2\\\".\"` — the same for `provider.chat(...)` (`openai.chat`) and OpenRouter.",
      "The page's warning to install from the `@ai-v6` dist-tag is the fix, but it is the only clue: a reader who already has a current `@ai-sdk/*` gets this error, whose \"AI SDK 5\" wording does not match the AI SDK 6 the page names. Not reinstalled here (harness rule).",
    ],
  },
  {
    title: "The Azure snippet does not import BuiltInAgent",
    tone: "warn",
    body: "It imports only `createAzure` and then calls `new BuiltInAgent(...)` → `ReferenceError: BuiltInAgent is not defined` at load. (It would also need `AZURE_API_KEY` and a real `resourceName`.)",
  },
  {
    title: "\"How it works\" table is broken",
    body: "Its first row reads `GPT-6 Luna | openai:gpt-6-luna |` — the model name and string are in the wrong columns and the provider/resolved-call cells are missing.",
  },
  {
    title: "Keys this repo lacks — errors kept as printed",
    body: "`minimax:MiniMax-M3` with no `MINIMAX_API_KEY` is sent anyway and fails at the provider: `login fail: Please carry the API secret key in the 'Authorization' field of the request header (1004)`. OpenRouter/compatible never get that far (version error above). The Anthropic and Google strings have their own routes.",
  },
  {
    title: "`apiKey: process.env.MY_OPENAI_KEY` silently falls back",
    body: "`MY_OPENAI_KEY` is unset here; the agent still answers because an undefined `apiKey` falls back to `OPENAI_API_KEY`. The page presents it as an alternative to the env var but doesn't say an unset value is not an error.",
  },
  {
    title: "Slash form works",
    body: "The runtime's own `BuiltInAgentModel` union lists only `provider/model` strings; the page uses `provider:model`. Both resolved for OpenAI in raw runs.",
  },
  {
    title: "The chat shows nothing when the run fails",
    tone: "warn",
    body: "With `@copilotkit/vue` 1.87.0, a run that ends in `RUN_ERROR` leaves only the user bubble in `CopilotChat` — no error text, no console error. The red strip under the demo is harness code: it prints what the provider reports through its `onError` prop (`agent_run_error_event: …`).",
  },
];

const sources: SourceRef[] = [
  { title: "Custom Models (AI SDK) — default", file: "frontend/server/pages/built-in-agent-model-selection/custom-model.ts" },
  { title: "apiKey in config", file: "frontend/server/pages/built-in-agent-model-selection/api-key.ts" },
  { title: "Azure (fails to load)", file: "frontend/server/pages/built-in-agent-model-selection/azure.ts" },
  { title: "OpenAI-compatible: provider.chat()", file: "frontend/server/pages/built-in-agent-model-selection/openai-compatible.ts" },
  { title: "OpenRouter", file: "frontend/server/pages/built-in-agent-model-selection/openrouter.ts" },
  { title: "MiniMax", file: "frontend/server/pages/built-in-agent-model-selection/minimax.ts" },
  { title: "The page runtime (harness)", file: "frontend/server/runtimes/built-in-agent-model-selection.ts" },
];
</script>

<template>
  <RouteNotes
    path="/built-in-agent/model-selection"
    :what="[
      'Choosing the model behind a `BuiltInAgent`: a `provider:model` string resolved by the runtime (OpenAI, Anthropic, Google, MiniMax — see the three sub-routes), or any AI SDK `LanguageModel` instance for custom endpoints, Azure, OpenRouter and OpenAI-compatible proxies.',
      'Every snippet is its own agent; `default` is the first AI SDK instance example. The demo shows the error a reader gets with the current @ai-sdk/openai.',
    ]"
    :try-it="{
      prompts: ['Say hi and name your model in one sentence.'],
      expect: 'default, provider.chat() and OpenRouter show the “Unsupported model version v4” error; “apiKey: MY_OPENAI_KEY” answers (falls back to OPENAI_API_KEY); MiniMax shows the provider\'s login error.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
