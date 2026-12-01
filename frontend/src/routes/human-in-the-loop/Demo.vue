<script setup lang="ts">
import { computed, type Component } from "vue";
import { useRoute, useRouter } from "vue-router";

import DemoFrame from "@/components/DemoFrame.vue";

import App from "./App.vue";
import HarnessNameAgentChat from "./HarnessNameAgentChat.vue";

/** harness: one tab per pattern the page prints code for. `?tab=` selects one. */
const TABS: { id: string; label: string; subtitle: string; comp: Component }[] = [
  {
    id: "hitl-tool",
    label: "Pattern 1 — useHumanInTheLoop",
    subtitle: "agent: default → hitl_agent · HITL tool: schedule_meeting",
    comp: App,
  },
  {
    id: "interrupt-agent",
    label: "interrupt() agent (page's TS backend, plain chat)",
    subtitle: "agent: hitl-name → hitl_name_agent · no Vue interrupt renderer printed",
    comp: HarnessNameAgentChat,
  },
];

const route = useRoute();
const router = useRouter();
const current = computed(() => TABS.find((t) => t.id === route.query.tab) ?? TABS[0]!);
function pick(id: string) {
  router.replace({ query: { ...route.query, tab: id } });
}
</script>

<template>
  <DemoFrame parent-path="/human-in-the-loop" :subtitle="current.subtitle">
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
      <!-- harness: the page's markup has no layout; this wrapper only gives the chat a height. -->
      <div :key="current.id" class="demo-stack min-h-0 flex-1 overflow-auto p-3">
        <component :is="current.comp" />
      </div>
    </div>
  </DemoFrame>
</template>
