<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import DemoFrame from "@/components/DemoFrame.vue";
import { CopilotKitProvider } from "@copilotkit/vue/v2";

import PrimitivesTab from "./PrimitivesTab.vue";
import RunStatePanel from "./RunStatePanel.vue";
import App from "./src/App.vue";

/** One tab per Vue component on the page, in page order. `?tab=` selects one. */
const TABS = [
  { id: "plain-ui", label: "Driving it from plain UI (App.vue + HeadlessInterruptPanel.vue)" },
  { id: "primitives", label: "The primitives (ApprovalPanel.vue)" },
] as const;

const route = useRoute();
const router = useRouter();
const current = computed(() => TABS.find((t) => t.id === route.query.tab) ?? TABS[0]);
function pick(id: string) {
  router.replace({ query: { ...route.query, tab: id } });
}
</script>

<template>
  <DemoFrame
    parent-path="/human-in-the-loop/headless"
    subtitle="agent: interrupt-headless → headless_interrupt_agent (useInterrupt page's Deep Agent) · /api/pages/human-in-the-loop-headless"
  >
    <div class="flex h-full flex-col">
      <nav class="flex shrink-0 flex-wrap gap-1 border-b border-slate-200 px-3 py-1.5 text-sm dark:border-slate-800">
        <button
          v-for="t in TABS"
          :key="t.id"
          type="button"
          :data-tab="t.id"
          class="rounded px-2.5 py-1"
          :class="current.id === t.id ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'"
          @click="pick(t.id)"
        >
          {{ t.label }}
        </button>
      </nav>
      <div class="min-h-0 flex-1 overflow-auto p-3">
        <App v-if="current.id === 'plain-ui'" key="plain-ui">
          <RunStatePanel />
        </App>
        <!-- harness: the primitives snippet has no App.vue of its own; a fresh provider on this page's runtime -->
        <CopilotKitProvider v-else key="primitives" runtime-url="/api/pages/human-in-the-loop-headless">
          <PrimitivesTab />
        </CopilotKitProvider>
      </div>
    </div>
  </DemoFrame>
</template>
