<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The page's server.ts cannot run: `agent` and `verifyAppSession` are undefined",
    tone: "warn",
    body: "`tsc -p tsconfig.node.json` on the verbatim copy (`server/runtimes/_headless-threads.doc.ts`, not mounted): `TS2304: Cannot find name 'agent'` and `TS2304: Cannot find name 'verifyAppSession'`. It also needs `CPK_INTELLIGENCE_API_KEY`, which this harness does not have. The mounted runtime is harness: `identifyUser` (static demo user) + `InMemoryAgentRunner`, no Intelligence.",
  },
  {
    title: "Without Intelligence: list and switch work, every mutation throws",
    tone: "warn",
    body: [
      "Verified 2026-11-13: after a run and a page reload, `ThreadSidebar` lists the thread as \"New conversation\"; clicking it calls `setActiveThreadId(id, { explicit: true })` and the chat replays the earlier turn from the in-memory runner.",
      "Rename / Archive / Delete throw `Error: Thread mutations are not available on this CopilotKit runtime` (unhandled, from the click handler); the runtime reports `threadEndpoints.mutations: false` and answers 422 to PATCH/DELETE.",
      "The list does not update after a run without a reload (`realtimeMetadata: false`); the page's \"stays synchronized in realtime\" is an Intelligence feature.",
    ],
  },
  {
    title: "The pagination snippet throws `useThreads is not defined`",
    tone: "warn",
    body: "It has no imports (vue-tsc TS2304) and no file name or mount point. Mounted under the same providers in the demo's second tab: `ReferenceError: useThreads is not defined` at setup, and the tab renders nothing.",
  },
  {
    title: "Unstyled sidebar; App.vue relies on Tailwind",
    body: "`ThreadSidebar` is a bare `<ul>`; App.vue uses `class=\"flex\"` (Tailwind) with `height: 100dvh`, which inside a framed page pushes the composer below the fold. The demo adds a scoped width/border for the list only.",
  },
  {
    title: "Links double `/vue`; one leaves the framework",
    body: "`/vue/deepagents/vue/prebuilt-components/copilot-threads-drawer` and `/vue/deepagents/vue/threads-lifecycle#…` 404; `/intelligence/connect-your-runtime` has no framework prefix.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/ThreadSidebar.vue — the page's code", file: "frontend/src/routes/headless-threads/components/ThreadSidebar.vue", region: "thread-sidebar" },
  { title: "src/App.vue — the page's code", file: "frontend/src/routes/headless-threads/App.vue", region: "headless-threads-app" },
  { title: "Pagination snippet (here LoadMore.vue)", file: "frontend/src/routes/headless-threads/components/LoadMore.vue", region: "thread-load-more" },
  { title: "server.ts — the page's runtime, verbatim (not mounted)", file: "frontend/server/runtimes/_headless-threads.doc.ts", region: "headless-threads-doc-server" },
  { title: "Runtime actually mounted — identifyUser + InMemoryAgentRunner (harness)", file: "frontend/server/runtimes/headless-threads.ts", region: "headless-threads-runtime" },
  { title: "Doc snapshot — headless-threads.md", file: "doc-snapshot/pages/headless-threads.md" },
];
</script>

<template>
  <RouteNotes
    path="/headless-threads"
    :what="[
      'Your own thread list over `useThreads` (list, rename, archive, delete, paginate) beside a `CopilotChat`, switching conversations with `useCopilotChatConfiguration().setActiveThreadId`.',
      'The page assumes CopilotKit Intelligence. Here the runtime lists and replays threads locally (identifyUser + InMemoryAgentRunner); mutations are unavailable without Intelligence.',
    ]"
    :try-it="{
      prompts: ['Remember the word MANGO. Reply OK.'],
      expect: 'Reload the page: the thread appears as “New conversation”; click it and the MANGO turn replays.',
      fail: 'Rename/Archive/Delete throw “Thread mutations are not available…”. Empty list after a reload: the runtime restarted and the in-memory threads are gone.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
