<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The page is an unfinished placeholder",
    tone: "warn",
    body: "`/vue/deepagents/built-in-agent` is two paragraphs and a link out, and its source ships a visible TODO (`{/* TODO: Placeholder. Expand with a one-page summary ... when to choose BIA vs an external framework, model support matrix, what BIA does and doesn't support (no subagents, no native HITL primitive) ... */}`) in the published markdown.",
  },
  {
    title: "Every Built-in Agent guide lives outside the Vue section",
    tone: "warn",
    body: "The page sends the reader to \"the docs root\". `/vue/deepagents/server-tools`, `/mcp-servers`, `/advanced-configuration` and `/model-selection` all return the soft-404 shell (`<title>deepagents</title>`, `.md` → `Not found`); the guides are only at `/server-tools` etc., where the sidebar and links are framework-neutral/React (the root page's feature cards promise \"Render rich React components\").",
  },
  {
    title: "A Deep Agents reader gets no guidance on combining the two",
    body: "The page says BuiltInAgent *replaces* an external framework, but never says whether a Vue + Deep Agents app should use it, nor how it sits beside a `LangGraphAgent` in the same `agents` map. (It can: the runtimes in this repo mix both.)",
  },
  {
    title: "Demo is harness code",
    body: "No code block exists to copy, so the demo fills the inline signature `BuiltInAgent({ model, tools, prompt })` with the Quickstart model and a trivial `getServerTime` tool. Verified 2026-11-13: the tool runs in the runtime process (`node v24.19.0`, the runtime's pid) and the answer cites it.",
  },
];

const sources: SourceRef[] = [
  { title: "The page runtime (harness BuiltInAgent)", file: "frontend/server/runtimes/built-in-agent.ts" },
  { title: "Demo (harness chat)", file: "frontend/src/routes/built-in-agent/_harness/HarnessChat.vue" },
];
</script>

<template>
  <RouteNotes
    path="/built-in-agent"
    :what="[
      'CopilotKit\'s Built-in Agent runs the model loop inside the Copilot Runtime process — no separate agent server. The Vue + Deep Agents page only describes it in one paragraph and links to the doc-root guides, which this repo covers as the routes below it.',
      'The demo is a harness BuiltInAgent with one server tool that reports the runtime\'s own process, to make the \'in-process\' point visible.',
    ]"
    :try-it="{
      prompts: ['Where and when are you running?'],
      expect: 'The agent calls getServerTime and answers with the runtime process\'s Node version and the current UTC time.',
      fail: 'No answer: OPENAI_API_KEY missing or the runtime is restarting.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
