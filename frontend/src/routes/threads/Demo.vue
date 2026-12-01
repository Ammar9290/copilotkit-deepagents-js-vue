<!--
  Threads → AG-UI Streams — https://docs.copilotkit.ai/vue/deepagents/AG-UI-Streams
  harness: the whole file. The page prints no code to run (a coding-agent
  prompt, `npx copilotkit@latest init`, `npm run dev`). What can be checked
  without a CopilotKit Intelligence key is what the runtime itself reports, so
  this demo probes it: GET /info (threadEndpoints) and GET /threads on two
  runtimes — a plain one (/api/pages/sample) and one with identifyUser +
  InMemoryAgentRunner (/api/pages/threads) — next to a chat on the latter so a
  thread can be created and the probe re-run.
-->
<script setup lang="ts">
import { onMounted, ref } from "vue";

import DemoFrame from "@/components/DemoFrame.vue";
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";

interface Probe {
  base: string;
  label: string;
  info?: unknown;
  threadsStatus?: number;
  threads?: unknown;
}
const probes = ref<Probe[]>([
  { base: "/api/pages/sample", label: "plain runtime (no identifyUser, no runner)" },
  { base: "/api/pages/threads", label: "identifyUser + InMemoryAgentRunner (no Intelligence)" },
]);

async function probe() {
  for (const p of probes.value) {
    const info = await fetch(`${p.base}/info`).then((r) => r.json()).catch((e) => String(e));
    p.info = { mode: info?.mode, threadEndpoints: info?.threadEndpoints, intelligence: info?.intelligence ?? "(absent)" };
    const r = await fetch(`${p.base}/threads?agentId=default`);
    p.threadsStatus = r.status;
    p.threads = await r.json().catch(() => null);
  }
}
onMounted(probe);
</script>

<template>
  <DemoFrame parent-path="/threads" subtitle="no code on the page · runtime probe + chat on /api/pages/threads">
    <div class="flex h-full">
      <div class="w-[46%] shrink-0 overflow-auto border-r border-slate-200 p-4 text-xs dark:border-slate-800">
        <button type="button" data-action="probe" class="mb-3 rounded border border-slate-400 px-3 py-1 text-sm" @click="probe">Re-run probe</button>
        <div v-for="p in probes" :key="p.base" class="mb-4">
          <p class="font-semibold text-slate-800 dark:text-slate-100">{{ p.base }} — {{ p.label }}</p>
          <pre class="mt-1 whitespace-pre-wrap rounded bg-slate-100 p-2 dark:bg-slate-900">GET /info → {{ JSON.stringify(p.info, null, 1) }}</pre>
          <pre class="mt-1 whitespace-pre-wrap rounded bg-slate-100 p-2 dark:bg-slate-900">GET /threads → HTTP {{ p.threadsStatus }} {{ JSON.stringify(p.threads, null, 1) }}</pre>
        </div>
      </div>
      <div class="min-w-0 flex-1">
        <CopilotKitProvider runtime-url="/api/pages/threads">
          <CopilotChat />
        </CopilotKitProvider>
      </div>
    </div>
  </DemoFrame>
</template>
