<script setup lang="ts">
import { CopilotChat } from "@copilotkit/vue/v2";
import { ref } from "vue";

import DemoFrame from "@/components/DemoFrame.vue";

import OverrideProvider from "./src/OverrideProvider.vue";
import StandardProvider from "./src/StandardProvider.vue";

// harness: two tabs — the page's provider as it is, and the `overrides`
// catalog (Card → MyCard). `?tab=override` opens the second. No chart/map
// plugin is installed: the page's Vue setup for this page doesn't show one in
// its provider snippet, so a Chart shows what a reader of this page gets.
const tab = ref(new URLSearchParams(location.search).get("tab") === "override" ? "override" : "standard");
</script>

<template>
  <DemoFrame
    parent-path="/generative-ui/components/standard-catalog"
    subtitle="agent: default → genui_agent (Deep Agent) · standardUI / appUI (Card → MyCard)"
  >
    <div class="flex h-full flex-col">
      <nav class="flex shrink-0 gap-1 border-b border-slate-200 px-3 py-1.5 text-xs dark:border-slate-800">
        <button
          v-for="t in ['standard', 'override']"
          :key="t"
          class="rounded px-2 py-1"
          :class="tab === t ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'"
          @click="tab = t"
        >
          {{ t === "standard" ? "standardUI (as it is)" : "appUI — overrides: { Card: MyCard }" }}
        </button>
      </nav>
      <div class="min-h-0 flex-1">
        <StandardProvider v-if="tab === 'standard'">
          <div style="height: 100%"><CopilotChat /></div>
        </StandardProvider>
        <OverrideProvider v-else>
          <div style="height: 100%"><CopilotChat /></div>
        </OverrideProvider>
      </div>
    </div>
  </DemoFrame>
</template>
