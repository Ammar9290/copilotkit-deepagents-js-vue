<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";

import DemoFrame from "@/components/DemoFrame.vue";

import ProbePanel, { type Probe } from "../_harness/ProbePanel.vue";

// harness: the page prints no frontend code. The chat runs on a fixed thread
// id kept in localStorage, so after the runtime restarts (touch server.ts)
// a reload asks the runner for the same thread — and the in-memory runner
// no longer has it. The probes read that thread straight from the runtime.
const B = "/api/pages/backend-agent-runner";
const V = "/api/pages/backend-agent-runner-variants";
const KEY = "harness:agent-runner:thread";
let threadId = "";
try {
  threadId = localStorage.getItem(KEY) ?? "";
  if (!threadId) {
    threadId = crypto.randomUUID();
    localStorage.setItem(KEY, threadId);
  }
} catch {
  threadId = crypto.randomUUID();
}
function newThread() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  location.reload();
}

const probes: Probe[] = [
  { label: "runtime process + snippet load status", method: "GET", path: `${B}/_harness/status`, expect: "SqliteAgentRunner needs better-sqlite3" },
  { label: `${B}/threads/:threadId/messages (this chat)`, method: "GET", path: (c) => `${B}/threads/${c.threadId}/messages`, expect: "history is lost on restart" },
  { label: `${B}/threads (list)`, method: "GET", path: `${B}/threads`, expect: "in-memory: lists every thread in the process" },
  { label: `${V}/sqlite/info (SqliteAgentRunner runtime)`, method: "GET", path: `${V}/sqlite/info`, expect: "durable runner survives restarts" },
  { label: `${V}/my-runner/info (MyRunner subclass)`, method: "GET", path: `${V}/my-runner/info` },
];
</script>

<template>
  <DemoFrame parent-path="/backend/agent-runner" :subtitle="`InMemoryAgentRunner (bounded) · thread ${threadId.slice(0, 8)}…`">
    <div class="grid h-full grid-cols-1 md:grid-cols-[3fr_2fr]">
      <div class="flex min-h-0 flex-col border-r border-slate-200 dark:border-slate-800">
        <div class="flex items-center justify-between border-b border-slate-200 px-3 py-1.5 text-xs dark:border-slate-800">
          <span class="font-mono text-slate-500">threadId {{ threadId }}</span>
          <button type="button" class="rounded border border-slate-300 px-2 py-0.5 dark:border-slate-700" @click="newThread">new thread</button>
        </div>
        <div class="min-h-0 flex-1">
          <CopilotKitProvider :runtime-url="B">
            <div class="h-full"><CopilotChat :thread-id="threadId" /></div>
          </CopilotKitProvider>
        </div>
      </div>
      <div class="min-h-0">
        <ProbePanel :probes="probes" :context="{ threadId }" autorun title="What the runner holds (harness probes)" />
      </div>
    </div>
  </DemoFrame>
</template>
