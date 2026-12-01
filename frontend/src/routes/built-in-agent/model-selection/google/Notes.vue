<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "No GOOGLE_API_KEY in this repo — the run fails",
    tone: "warn",
    body: "Raw run and demo (2026-11-13): `RUN_ERROR \"Google Generative AI API key is missing. Pass it using the 'apiKey' parameter or the GOOGLE_GENERATIVE_AI_API_KEY environment variable.\"` Kept as printed.",
  },
  {
    title: "The error names a different env var than the page",
    tone: "warn",
    body: "The page (and the runtime, which reads `process.env.GOOGLE_API_KEY`) uses `GOOGLE_API_KEY`; the error comes from `@ai-sdk/google` and tells the reader to set `GOOGLE_GENERATIVE_AI_API_KEY`, which the runtime does not read for the key. A reader following the error message would set the wrong variable.",
  },
  {
    title: "Not reachable from the Vue + Deep Agents docs",
    tone: "warn",
    body: "The section is at `/model-selection#google`; `/vue/deepagents/model-selection` is the soft-404 shell.",
  },
  {
    title: "The chat shows nothing when the run fails",
    tone: "warn",
    body: "With `@copilotkit/vue` 1.87.0, a run that ends in `RUN_ERROR` leaves only the user bubble in `CopilotChat` — no error text, no console error. The red strip under the demo is harness code: it prints what the provider reports through its `onError` prop (`agent_run_error_event: …`).",
  },
];

const sources: SourceRef[] = [
  { title: "The page's Google snippet", file: "frontend/server/pages/built-in-agent-model-selection/google.ts" },
  { title: "The page runtime (harness)", file: "frontend/server/runtimes/built-in-agent-model-selection-google.ts" },
];
</script>

<template>
  <RouteNotes
    path="/built-in-agent/model-selection/google"
    :what="'A `BuiltInAgent` on the `google:gemini-3.8-flash` model string, keyed by `GOOGLE_API_KEY` — which this repo does not have, so the demo shows the resulting error.'"
    :try-it="{
      prompts: ['Say hi and name your model in one sentence.'],
      expect: 'Without GOOGLE_API_KEY: the missing-key error. With it in frontend/.env (and a restart): a reply from Gemini 3.8 Flash.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
