<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import DemoFrame from "@/components/DemoFrame.vue";
import { CopilotKitProvider } from "@copilotkit/vue/v2";

import App from "./App.vue";
import AppWithToolbar from "./AppWithToolbar.vue";
import ControlledChat from "./components/ControlledChat.vue";

const TABS = [
  { id: "drawer", label: "App.vue (drawer + chat)" },
  { id: "toolbar", label: "App.vue with toolbar button" },
  { id: "controlled", label: "ControlledChat.vue" },
] as const;
const route = useRoute();
const router = useRouter();
const tab = computed(() => TABS.find((t) => t.id === route.query.tab)?.id ?? "drawer");
function pick(id: string) {
  router.replace({ query: { ...route.query, tab: id } });
}
</script>

<template>
  <DemoFrame
    parent-path="/prebuilt-components/copilot-threads-drawer"
    subtitle="agent: support → sample_agent · InMemoryAgentRunner + static identifyUser · no Intelligence"
  >
    <div class="flex h-full flex-col">
      <nav class="flex shrink-0 gap-1 border-b border-slate-200 px-3 py-1.5 text-sm dark:border-slate-800">
        <button
          v-for="t in TABS"
          :key="t.id"
          type="button"
          :data-tab="t.id"
          class="rounded px-3 py-1"
          :class="tab === t.id ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'"
          @click="pick(t.id)"
        >
          {{ t.label }}
        </button>
      </nav>
      <div class="min-h-0 flex-1 overflow-hidden">
        <App v-if="tab === 'drawer'" key="drawer" />
        <AppWithToolbar v-else-if="tab === 'toolbar'" key="toolbar" />
        <!-- harness: the provider the page tells you to render ControlledChat inside -->
        <CopilotKitProvider
          v-else
          key="controlled"
          runtime-url="/api/pages/prebuilt-components-copilot-threads-drawer"
          public-license-key="ck_pub_..."
        >
          <ControlledChat />
        </CopilotKitProvider>
      </div>
    </div>
  </DemoFrame>
</template>
