<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Works as printed",
    body: "`new BuiltInAgent({ model: \"openai:gpt-6-luna\" })` (harness adds the missing import) — raw run 2026-11-13: streamed text, `RUN_FINISHED`, usage `provider: openai.responses`, `model: gpt-6-luna`. With `OPENAI_BASE_URL` unset the Responses API is used, as the page says.",
  },
  {
    title: "Not reachable from the Vue + Deep Agents docs",
    tone: "warn",
    body: "The section is at `/model-selection#openai`; `/vue/deepagents/model-selection` is the soft-404 shell.",
  },
  {
    title: "The table lists one OpenAI model",
    body: "Only `openai:gpt-6-luna` is listed; the page says any other id from the provider is passed through unchanged. Not exercised beyond the listed id.",
  },
];

const sources: SourceRef[] = [
  { title: "The page's OpenAI snippet", file: "frontend/server/pages/built-in-agent-model-selection/openai.ts" },
  { title: "The page runtime (harness)", file: "frontend/server/runtimes/built-in-agent-model-selection-openai.ts" },
];
</script>

<template>
  <RouteNotes
    path="/built-in-agent/model-selection/openai"
    :what="'A `BuiltInAgent` on the `openai:gpt-6-luna` model string, keyed by `OPENAI_API_KEY`.'"
    :try-it="{
      prompts: ['Say hi and name your model in one sentence.'],
      expect: 'A streamed reply from gpt-6-luna.',
      fail: 'An auth error: OPENAI_API_KEY missing from frontend/.env.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
