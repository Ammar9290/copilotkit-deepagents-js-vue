<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "ThreadControls works, and replay works with a local persisting runner",
    body: "Verified 2026-11-13 with `InMemoryAgentRunner` (no Intelligence): Open conversation → send \"Remember the word KIWI\" → New chat clears to the welcome screen → Open conversation replays the turn. After a full page reload the chat is empty until Open conversation, which replays it again. The page's claim that a persisting `AgentRunner` is enough for replay holds.",
  },
  {
    title: "RestoreHistory.vue: `myApi` is never defined",
    tone: "warn",
    body: "vue-tsc TS2304 `Cannot find name 'myApi'`. Mounted in the demo it throws `ReferenceError: myApi is not defined` from its watcher on load (it renders nothing, so the rest of the page keeps working).",
  },
  {
    title: "Every other snippet references names it never declares",
    tone: "warn",
    body: [
      "`<CopilotChat … :thread-id=\"myThreadId\" />` and `:thread-id=\"existingThreadId\"` — TS2339, undefined.",
      "`startConversation()` uses `myApi` and `config`; `submit()` uses `agent`, `copilotkit`, `myApi` — five TS2304 errors (kept in `snippets.ts`, not imported).",
      "The `server.ts` block needs `agent`, `verifyAppSession` and `CPK_INTELLIGENCE_API_KEY` (`_threads-lifecycle.doc.ts`, not mounted; TS2304 ×2).",
    ],
  },
  {
    title: "The page prints no app that renders ThreadControls",
    body: "`existingId` is a required prop with no source, and the component needs a `CopilotChatConfigurationProvider` above it. Harness: a provider pair, a fixed UUID for `existingId`, and a `CopilotChat`.",
  },
  {
    title: "Links double `/vue` or leave the framework",
    body: "`/vue/deepagents/vue/headless-threads` 404; `/intelligence/connect-your-runtime` and `/tutorials/multi-conversation-chat` have no framework prefix.",
  },
];

const sources: SourceRef[] = [
  { title: "src/components/ThreadControls.vue — the page's code", file: "frontend/src/routes/threads-lifecycle/components/ThreadControls.vue", region: "thread-controls" },
  { title: "src/components/RestoreHistory.vue — the page's code", file: "frontend/src/routes/threads-lifecycle/components/RestoreHistory.vue", region: "restore-history" },
  { title: "Explicit threadId / server replay fragments", file: "frontend/src/routes/threads-lifecycle/components/ExplicitThread.vue" },
  { title: "First-message snippets (type-checked only)", file: "frontend/src/routes/threads-lifecycle/snippets.ts" },
  { title: "server.ts — Scope Rich Threads, verbatim (not mounted)", file: "frontend/server/runtimes/_threads-lifecycle.doc.ts", region: "threads-lifecycle-doc-server" },
  { title: "Demo.vue — harness app around the snippets", file: "frontend/src/routes/threads-lifecycle/Demo.vue" },
  { title: "Runtime actually mounted — identifyUser + InMemoryAgentRunner (harness)", file: "frontend/server/runtimes/threads-lifecycle.ts", region: "threads-lifecycle-runtime" },
  { title: "Doc snapshot — threads-lifecycle.md", file: "doc-snapshot/pages/threads-lifecycle.md" },
];
</script>

<template>
  <RouteNotes
    path="/threads-lifecycle"
    :what="[
      'How a `threadId` is minted, how history comes back (server-side replay on an explicit id, or manual `setMessages`), and how to switch threads or start a fresh one through the chat configuration.',
      'Demo: the page’s ThreadControls above a CopilotChat, against a runtime whose in-memory runner keeps each thread’s events so they can be replayed.',
    ]"
    :try-it="{
      prompts: ['Remember the word KIWI. Reply OK.'],
      expect: 'Click Open conversation first, send the prompt, click New chat (welcome screen), then Open conversation — the KIWI turn comes back.',
      fail: 'Nothing replays: the runtime restarted and the in-memory thread is gone. The console error “myApi is not defined” is RestoreHistory.vue, expected.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
