<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "A Vue page whose only code block is React",
    tone: "warn",
    body: "The single provider snippet is `<CopilotKit runtimeUrl=… enableInspector={false}>` (TSX, React). The Vue form appears only in prose: `:enable-inspector=\"false\"`. The other block is a browser-console snippet. The demo's App.vue is therefore harness code, not the page's.",
  },
  {
    title: "What works in Vue (verified 2026-11-13, @copilotkit/vue 1.87.0)",
    body: "With no configuration the `<cpk-web-inspector>` element mounts in dev, the launcher sits top-right, and Home shows Runtime **Available** at `/api/pages/inspector`, live updates **Ready**, and the last `RUN_FINISHED`. With `:enable-inspector=\"false\"` no `cpk-web-inspector` element is created.",
  },
  {
    title: "Rich Threads and Automatic Learning are locked here",
    body: "No `CPK_INTELLIGENCE_API_KEY` in this repo: the sidebar footer reads **Intelligence is off**, Home offers **Copy setup prompt** / **Set it up yourself**, and Rich Threads shows the local example threads instead of real ones — as the page describes for the locked state. Try from here / View in your app were not exercised (they need real Threads).",
  },
  {
    title: "\"View in Inspector\" is described for React's CopilotChat only",
    body: "On this Vue page the shortcut is documented as \"In an official React `CopilotChat`…\". The Vue assistant toolbar in this harness shows only Copy; nothing tells a Vue reader whether the shortcut exists for them.",
  },
  {
    title: "The Inspector's open state follows you across demos",
    body: "Opening it once persists per origin: every other route's demo on :5210 then opens with the panel covering the page until it is closed. Worth knowing before recording.",
  },
  {
    title: "Many links point at pages outside this harness's snapshot",
    body: "troubleshooting/debug-mode, troubleshooting/error-debugging, intelligence/quickstart, agent-config, agentic-protocols/ag-ui, learning, react-native, vs-code-extension, `/reference/vue` — not checked here; `/vue/deepagents/react-native` on a Vue page is at least suspicious.",
  },
];

const sources: SourceRef[] = [
  { title: "App.vue — harness (the page prints no Vue code)", file: "frontend/src/routes/inspector/App.vue", region: "inspector-app" },
  { title: "Runtime — default → sample_agent (harness)", file: "frontend/server/runtimes/inspector.ts", region: "inspector-runtime" },
  { title: "Doc snapshot — inspector.md", file: "doc-snapshot/pages/inspector.md" },
];
</script>

<template>
  <RouteNotes
    path="/inspector"
    :what="[
      'The CopilotKit Inspector: a dev-only overlay (a `<cpk-web-inspector>` custom element) that shows the runtime connection, agents, the AG-UI event stream, context, and — with Intelligence — saved threads and learning.',
      'Demo: a chat with the Inspector on (the default) and a second tab with `:enable-inspector=&quot;false&quot;`.',
    ]"
    :try-it="{
      prompts: ['What’s the weather in Lima?'],
      expect: 'Click the kite launcher top-right: Home shows Runtime Available and RUN_FINISHED; AG-UI Events lists the run. The second tab has no launcher.',
      fail: 'No launcher: it was hidden for a day/week on localhost — run the page’s console snippet and reload.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
