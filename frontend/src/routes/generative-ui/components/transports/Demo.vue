<script setup lang="ts">
import { ref } from "vue";

import DemoFrame from "@/components/DemoFrame.vue";

import MarkdownTransport from "./src/MarkdownTransport.vue";
import OnlySomeAgents from "./src/OnlySomeAgents.vue";
import ToolTransport from "./src/ToolTransport.vue";

// harness: one tab per provider snippet. `?tab=` picks the first one shown.
const tabs = [
  { id: "tool", label: "Tool transport" },
  { id: "markdown", label: "Markdown transport" },
  { id: "shop", label: "agentIds: ['shop'] → chat as shop" },
  { id: "other", label: "agentIds: ['shop'] → chat as other" },
] as const;
type Tab = (typeof tabs)[number]["id"];
const q = new URLSearchParams(location.search).get("tab") as Tab | null;
const tab = ref<Tab>(q && tabs.some((t) => t.id === q) ? q : "tool");
</script>

<template>
  <DemoFrame
    parent-path="/generative-ui/components/transports"
    subtitle="runtime: generativeUI: true · default/shop → genui_agent · other → sample_agent"
  >
    <div class="flex h-full flex-col">
      <nav class="flex shrink-0 gap-1 border-b border-slate-200 px-3 py-1.5 text-xs dark:border-slate-800">
        <button
          v-for="t in tabs"
          :key="t.id"
          class="rounded px-2 py-1"
          :class="tab === t.id ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'"
          @click="tab = t.id"
        >
          {{ t.label }}
        </button>
      </nav>
      <div class="min-h-0 flex-1">
        <ToolTransport v-if="tab === 'tool'" />
        <MarkdownTransport v-else-if="tab === 'markdown'" />
        <OnlySomeAgents v-else :agent-id="tab" />
      </div>
    </div>
  </DemoFrame>
</template>
