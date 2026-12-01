<script setup lang="ts">
import { computed, type Component } from "vue";
import { useRoute, useRouter } from "vue-router";

import DemoFrame from "@/components/DemoFrame.vue";
import { CopilotKitProvider } from "@copilotkit/vue/v2";

import ApprovalTab from "./ApprovalTab.vue";
import HandlerPreprocess from "./HandlerPreprocess.vue";
import MultiInterruptList from "./MultiInterruptList.vue";
import MultipleInterrupts from "./MultipleInterrupts.vue";
import RunStatePanel from "./RunStatePanel.vue";
import App from "./src/App.vue";

/**
 * One tab per Vue snippet on the page, in page order. `?tab=` selects one.
 * The first tab is the page's own App.vue (it brings its own provider); the
 * others are fragments, so the harness gives each a fresh provider on this
 * page's runtime. The React step (app/page.tsx) cannot run here — see Notes.
 */
const TABS: { id: string; label: string; comp: Component; agentId: string; ownProvider?: boolean }[] = [
  { id: "chat-slot", label: "Chat slot (MeetingChat.vue)", comp: App, agentId: "gen-ui-interrupt", ownProvider: true },
  { id: "multiple", label: "Multiple + enabled", comp: MultipleInterrupts, agentId: "gen-ui-interrupt" },
  { id: "handler", label: "Preprocess with handler", comp: HandlerPreprocess, agentId: "gen-ui-interrupt" },
  { id: "approval", label: "Approve / Cancel (ApprovalPanel.vue)", comp: ApprovalTab, agentId: "default" },
  { id: "multi-list", label: "Multi-interrupt list", comp: MultiInterruptList, agentId: "default" },
];

const route = useRoute();
const router = useRouter();
const current = computed(() => TABS.find((t) => t.id === route.query.tab) ?? TABS[0]!);
function pick(id: string) {
  router.replace({ query: { ...route.query, tab: id } });
}
</script>

<template>
  <DemoFrame
    parent-path="/human-in-the-loop/useInterrupt"
    subtitle="agent: gen-ui-interrupt / default → use_interrupt_agent (Deep Agent) · /api/pages/human-in-the-loop-useinterrupt"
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
      <div class="flex min-h-0 flex-1 flex-col overflow-hidden">
        <component :is="current.comp" v-if="current.ownProvider" :key="current.id">
          <RunStatePanel class="shrink-0" :agent-id="current.agentId" />
        </component>
        <!-- harness: fragments get a fresh provider on this page's runtime -->
        <CopilotKitProvider v-else :key="current.id" runtime-url="/api/pages/human-in-the-loop-useinterrupt">
          <RunStatePanel class="shrink-0" :agent-id="current.agentId" />
          <div class="min-h-0 flex-1"><component :is="current.comp" /></div>
        </CopilotKitProvider>
      </div>
    </div>
  </DemoFrame>
</template>
