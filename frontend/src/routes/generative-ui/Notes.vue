<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Two links leave the Vue + Deep Agents docs for React pages",
    tone: "warn",
    body: [
      "**Display Only** links to `/generative-ui/display` and **Interactive** to `/generative-ui/interactive` — no `/vue/deepagents` prefix. Both resolve (checked 2026-11-13), but they redirect to the unscoped `/generative-ui/your-components/display-only` and `/generative-ui/your-components/interactive`, whose first line is \"Register **React** components that your agent can render in the chat\". A Vue reader lands on the default-framework site with no way back to the Vue section.",
    ],
  },
  {
    title: "\"Your Components\" is a 404",
    tone: "warn",
    body: "`/vue/deepagents/generative-ui/your-components` returns 404 (HTML and `.md`). The two items above it are the pages that link was presumably meant to group.",
  },
  {
    title: "\"Components and surfaces\" promises React components on a Vue page",
    body: "Its one-line description says \"the agent renders your **React** components\". The linked page itself covers Vue (it has a Vue tab on every step).",
  },
  {
    title: "The list skips most of the section",
    body: "The sidebar under Generative UI also has A2UI fixed/dynamic schema, JSON Render, Hashbrown, Open Generative UI and Tool-based pages; the overview lists none of them, and lists \"State Rendering\" and \"MCP Apps\" with a different taxonomy from the sidebar's.",
  },
  {
    title: "Every other link resolves",
    body: "Tool Rendering, State Rendering, MCP Apps, Components and surfaces and A2UI under `/vue/deepagents/generative-ui/…` all return 200.",
  },
];

const sources: SourceRef[] = [{ title: "The page as fetched (markdown)", file: "doc-snapshot/pages/generative-ui.md" }];
</script>

<template>
  <RouteNotes
    path="/generative-ui"
    :what="[
      'The section overview: eight bullets linking to the generative-UI approaches. It prints no code, so there is no demo — this route checks its links.',
      'Each link was fetched as `https://docs.copilotkit.ai<path>` and `<path>.md` on 2026-11-13, following redirects.',
    ]"
    :findings="findings"
    :sources="sources"
  />
</template>
