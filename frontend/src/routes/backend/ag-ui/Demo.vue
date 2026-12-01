<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { ref } from "vue";

import DemoFrame from "@/components/DemoFrame.vue";

import AgUiEventLog from "./AgUiEventLog.vue";

// harness: the AG-UI page prints no code (its Vue snippets are blank). The
// runtime registers the custom-AG-UI-agent page's classes; pick one, chat,
// and watch the protocol events arrive on the right.
const agents = [
  { id: "default", label: "default — EchoAgent" },
  { id: "support", label: "SupportAgent (clone override)" },
  { id: "support-no-clone", label: "SupportAgent without clone" },
  { id: "remote", label: "HttpAgent(AGENT_URL!)" },
];
const agentId = ref("default");
const errors = ref<string[]>([]);
function onError(e: { error: Error; code: string }) {
  errors.value = [...errors.value.slice(-2), `${e.code}: ${e.error?.message ?? String(e.error)}`];
}
</script>

<template>
  <DemoFrame parent-path="/backend/ag-ui" subtitle="custom AbstractAgent subclasses · /api/pages/backend-ag-ui">
    <div class="flex h-full flex-col">
      <div class="flex flex-wrap items-center gap-1 border-b border-slate-200 px-3 py-1.5 text-xs dark:border-slate-800">
        <span class="mr-1 text-slate-500">agent:</span>
        <button
          v-for="a in agents"
          :key="a.id"
          type="button"
          class="rounded border px-2 py-0.5"
          :class="a.id === agentId ? 'border-[var(--accent)] bg-[var(--accent)] text-white' : 'border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300'"
          @click="agentId = a.id; errors = []"
        >
          {{ a.label }}
        </button>
      </div>
      <CopilotKitProvider runtime-url="/api/pages/backend-ag-ui" @error="onError">
        <div :key="agentId" class="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-2">
          <div class="flex min-h-0 flex-col border-r border-slate-200 dark:border-slate-800">
            <div class="min-h-0 flex-1"><CopilotChat :agent-id="agentId" /></div>
            <div v-if="errors.length" class="border-t border-red-200 bg-red-50 px-3 py-2 font-mono text-xs text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
              <div v-for="(e, i) in errors" :key="i">{{ e }}</div>
            </div>
          </div>
          <div class="min-h-0"><AgUiEventLog :agent-id="agentId" /></div>
        </div>
      </CopilotKitProvider>
    </div>
  </DemoFrame>
</template>
