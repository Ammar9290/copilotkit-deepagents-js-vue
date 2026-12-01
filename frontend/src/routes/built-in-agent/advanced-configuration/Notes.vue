<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The system-prompt snippet often ends with no reply (runtime 1.90.0)",
    tone: "warn",
    body: [
      "The prompt tells the model to \"Always check the knowledge base before answering\", but the snippet gives it no knowledge-base tool. Verified 2026-11-23 on `@copilotkit/runtime` 1.90.0: the model often calls BuiltInAgent's built-in `AGUISendStateSnapshot` tool instead, and the run finishes after that one tool call with **no text** — the chat shows an empty assistant bubble.",
      "On 1.87.0 the same snippet answered normally (\"I'm Acme Corp's customer support assistant.\"). The page doesn't mention tool budgets (`maxSteps`) or that BuiltInAgent ships its own tools a prompt like this can trigger.",
    ],
  },
  {
    title: "Not reachable from the Vue + Deep Agents docs",
    tone: "warn",
    body: "Served only at `/advanced-configuration`; `/vue/deepagents/advanced-configuration` is the soft-404 shell. The Vue Custom Agent page links to exactly that dead URL (`/vue/deepagents/advanced-configuration#provider-specific-options`).",
  },
  {
    title: "`prompt` is listed as overridable but is never read from forwardedProps",
    tone: "warn",
    body: [
      "The page's `overridableProperties: [\"model\", \"temperature\", \"prompt\"]` example and its full list both include `prompt`. In `@copilotkit/runtime` 1.87.0 `BuiltInAgent.run` reads `model`, `toolChoice`, the sampling numbers, `stopSequences`, `seed`, `maxRetries` and `providerOptions` from `forwardedProps` — and never `prompt`.",
      "Verified with raw runs on the `overridable` agent: `forwardedProps: { prompt: \"Your secret codeword is PELICAN…\" }` → the model answers `NONE`; `{ prompt: \"answer ONLY in French\" }` → `Hello!`. `{ model: \"anthropic:claude-sonnet-4-6\" }` *is* honoured (the run switches provider and fails on the missing key), and the same override sent to the non-overridable `tool-choice` agent is ignored.",
    ],
  },
  {
    title: "The page shows no frontend side of overrides",
    body: "It says the frontend can override properties but never says they travel as `forwardedProps`, nor how a Vue app sets them (`CopilotKitProvider`'s `properties` prop). The page prints no frontend code at all.",
  },
  {
    title: "Snippets have no imports; one cannot load, one is not code",
    body: [
      "No snippet imports `BuiltInAgent` (harness adds the one import line, marked). \"Multi-step tool calling\" uses `searchDocs` and `createTicket` from another page → `ReferenceError: searchDocs is not defined` at load.",
      "The `createSafeUrlDownload` example is a fragment (`factory: (ctx) => streamText({ // ... })` with no surrounding object and no `streamText` import), so it is not loaded.",
    ],
  },
  {
    title: "Anthropic thinking needs a key this repo does not have",
    body: "`anthropic-thinking` → `RUN_ERROR \"Anthropic API key is missing. Pass it using the 'apiKey' parameter or the ANTHROPIC_API_KEY environment variable.\"` Only `OPENAI_API_KEY` is set in frontend/.env. Kept as printed.",
  },
  {
    title: "What runs (2026-11-13, gpt-6-luna)",
    body: "`default` (system prompt) introduces itself as Acme Corp's support assistant. `tool-choice`, `generation-parameters` (temperature, topP, topK, penalties, stopSequences, seed on a Responses-API reasoning model), `openai-reasoning`, `message-forwarding` and `url-download` all finish with text and no `RUN_ERROR`; whether `topK` was dropped with a warning is only visible in the runtime log. `reasoningEffort: \"high\"` produced the same reasoning-token count as the default (55 vs 57) on a small arithmetic prompt — not distinguishable here. Reasoning events arrive with no content (`REASONING_MESSAGE_START`/`END`, no deltas).",
  },
  {
    title: "The chat shows nothing when the run fails",
    tone: "warn",
    body: "With `@copilotkit/vue` 1.87.0, a run that ends in `RUN_ERROR` leaves only the user bubble in `CopilotChat` — no error text, no console error. The red strip under the demo is harness code: it prints what the provider reports through its `onError` prop (`agent_run_error_event: …`).",
  },
];

const sources: SourceRef[] = [
  { title: "System prompt (default)", file: "frontend/server/pages/built-in-agent-advanced-configuration/system-prompt.ts" },
  { title: "Overridable properties", file: "frontend/server/pages/built-in-agent-advanced-configuration/overridable.ts" },
  { title: "Generation parameters", file: "frontend/server/pages/built-in-agent-advanced-configuration/generation-parameters.ts" },
  { title: "Provider options — OpenAI", file: "frontend/server/pages/built-in-agent-advanced-configuration/openai-reasoning.ts" },
  { title: "Provider options — Anthropic", file: "frontend/server/pages/built-in-agent-advanced-configuration/anthropic-thinking.ts" },
  { title: "Multi-step (fails to load)", file: "frontend/server/pages/built-in-agent-advanced-configuration/multi-step.ts" },
  { title: "URL attachments", file: "frontend/server/pages/built-in-agent-advanced-configuration/url-download.ts" },
  { title: "The page runtime (harness)", file: "frontend/server/runtimes/built-in-agent-advanced-configuration.ts" },
];
</script>

<template>
  <RouteNotes
    path="/built-in-agent/advanced-configuration"
    :what="[
      'The `BuiltInAgent` options beyond `model`: `maxSteps`, `toolChoice`, `prompt`, sampling parameters, `providerOptions`, `overridableProperties`, system/developer message forwarding and `urlDownload`.',
      'Every snippet is registered as its own agent; pick one above the chat. `default` is the system-prompt snippet because its effect is visible in one message.',
    ]"
    :try-it="{
      prompts: ['Who are you? Answer in one sentence.'],
      expect: 'default answers as Acme Corp\'s customer support agent; the other OpenAI agents answer generically; “anthropic thinking” shows the missing-key error.',
      fail: 'All agents fail: OPENAI_API_KEY missing or the runtime is restarting.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
