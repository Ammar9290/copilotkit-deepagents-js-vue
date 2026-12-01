<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { computed, ref } from "vue";

import DemoFrame from "@/components/DemoFrame.vue";

import ProbePanel, { type Probe } from "../backend/_harness/ProbePanel.vue";

// harness: the page's frontend snippet is React (`<CopilotKit headers={{
// Authorization: `Bearer ${userToken}` }}>` from @copilotkit/react-core).
// This is the Vue equivalent — CopilotKitProvider's `headers` prop — which
// the page never shows. The chat keeps one thread id across user switches,
// so switching to bob on alice's thread hits the page's onBeforeHandler.
const users = ["alice", "bob", "(no token)"] as const;
const user = ref<(typeof users)[number]>("alice");
const threadId = ref(crypto.randomUUID());
const headers = computed((): Record<string, string> => {
  const h: Record<string, string> = {};
  if (user.value !== "(no token)") h.Authorization = `Bearer ${user.value}`;
  return h;
});
const errors = ref<string[]>([]);
function onError(e: { error: Error; code: string }) {
  errors.value = [...errors.value.slice(-2), `${e.code}: ${e.error?.message ?? String(e.error)}`];
}
function pick(u: (typeof users)[number]) {
  user.value = u;
  errors.value = [];
}

const B = "/api/pages/auth";
const probes: Probe[] = [
  { label: `${B}/info — no Authorization`, method: "GET", path: `${B}/info`, expect: "401 from onRequest" },
  { label: `${B}/info — Bearer alice`, method: "GET", path: `${B}/info`, headers: { authorization: "Bearer alice" }, expect: "200" },
  { label: `${B}/threads/:chatThread/messages — Bearer alice`, method: "GET", path: (c) => `${B}/threads/${c.threadId}/messages`, headers: { authorization: "Bearer alice" }, expect: "owner reads history", manual: true },
  { label: `${B}/threads/:chatThread/messages — Bearer bob`, method: "GET", path: (c) => `${B}/threads/${c.threadId}/messages`, headers: { authorization: "Bearer bob" }, expect: "403 from onBeforeHandler", manual: true },
];
</script>

<template>
  <DemoFrame parent-path="/auth" subtitle="headers → runtime hooks → forwarded to agent · /api/pages/auth">
    <div class="grid h-full grid-cols-1 md:grid-cols-[3fr_2fr]">
      <div class="flex min-h-0 flex-col border-r border-slate-200 dark:border-slate-800">
        <div class="flex flex-wrap items-center gap-1 border-b border-slate-200 px-3 py-1.5 text-xs dark:border-slate-800">
          <span class="mr-1 text-slate-500">signed in as:</span>
          <button
            v-for="u in users"
            :key="u"
            type="button"
            class="rounded border px-2 py-0.5"
            :class="u === user ? 'border-[var(--accent)] bg-[var(--accent)] text-white' : 'border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300'"
            @click="pick(u)"
          >
            {{ u }}
          </button>
          <span class="ml-auto font-mono text-slate-500">thread {{ threadId.slice(0, 8) }}…</span>
        </div>
        <div class="min-h-0 flex-1">
          <CopilotKitProvider :key="user" runtime-url="/api/pages/auth" :headers="headers" @error="onError">
            <div class="h-full"><CopilotChat :thread-id="threadId" /></div>
          </CopilotKitProvider>
        </div>
        <div v-if="errors.length" class="border-t border-red-200 bg-red-50 px-3 py-2 font-mono text-xs text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          <div class="mb-0.5 font-sans font-semibold">Errors reported to the provider (harness onError)</div>
          <div v-for="(e, i) in errors" :key="i">{{ e }}</div>
        </div>
      </div>
      <div class="min-h-0">
        <ProbePanel :probes="probes" :context="{ threadId }" autorun title="The page's hooks, probed (harness)" />
      </div>
    </div>
  </DemoFrame>
</template>
