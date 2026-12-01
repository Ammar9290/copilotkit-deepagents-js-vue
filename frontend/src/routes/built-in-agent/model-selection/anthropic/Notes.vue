<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "No ANTHROPIC_API_KEY in this repo — the run fails",
    tone: "warn",
    body: "Raw run and demo (2026-11-13): `RUN_STARTED` then `RUN_ERROR \"Anthropic API key is missing. Pass it using the 'apiKey' parameter or the ANTHROPIC_API_KEY environment variable.\"` The model string is kept as printed; with a key set it would resolve through the runtime's nested `@ai-sdk/anthropic` 3.x.",
  },
  {
    title: "The error arrives only when a message is sent",
    body: "The agent constructs fine and `/info` lists it; nothing warns at start-up that the key is missing.",
  },
  {
    title: "Not reachable from the Vue + Deep Agents docs",
    tone: "warn",
    body: "The section is at `/model-selection#anthropic`; `/vue/deepagents/model-selection` is the soft-404 shell.",
  },
  {
    title: "The chat shows nothing when the run fails",
    tone: "warn",
    body: "With `@copilotkit/vue` 1.87.0, a run that ends in `RUN_ERROR` leaves only the user bubble in `CopilotChat` — no error text, no console error. The red strip under the demo is harness code: it prints what the provider reports through its `onError` prop (`agent_run_error_event: …`).",
  },
];

const sources: SourceRef[] = [
  { title: "The page's Anthropic snippet", file: "frontend/server/pages/built-in-agent-model-selection/anthropic.ts" },
  { title: "The page runtime (harness)", file: "frontend/server/runtimes/built-in-agent-model-selection-anthropic.ts" },
];
</script>

<template>
  <RouteNotes
    path="/built-in-agent/model-selection/anthropic"
    :what="'A `BuiltInAgent` on the `anthropic:claude-sonnet-4-6` model string, keyed by `ANTHROPIC_API_KEY` — which this repo does not have, so the demo shows the resulting error.'"
    :try-it="{
      prompts: ['Say hi and name your model in one sentence.'],
      expect: 'Without ANTHROPIC_API_KEY: the missing-key error. With it in frontend/.env (and a runtime restart): a reply from Claude Sonnet 4.6.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
