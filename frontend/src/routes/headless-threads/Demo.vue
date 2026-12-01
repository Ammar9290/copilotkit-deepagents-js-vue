<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import DemoFrame from "@/components/DemoFrame.vue";
import { CopilotChatConfigurationProvider, CopilotKitProvider } from "@copilotkit/vue/v2";

import App from "./App.vue";
import LoadMore from "./components/LoadMore.vue";

const route = useRoute();
const router = useRouter();
const tab = computed(() => (route.query.tab === "pagination" ? "pagination" : "app"));
function pick(id: string) {
  router.replace({ query: { tab: id } });
}
</script>

<template>
  <DemoFrame parent-path="/headless-threads" subtitle="agent: my-agent → sample_agent · InMemoryAgentRunner + static identifyUser · no Intelligence">
    <div class="harness-ht flex h-full flex-col">
      <nav class="flex shrink-0 gap-1 border-b border-slate-200 px-3 py-1.5 text-sm dark:border-slate-800">
        <button type="button" data-tab="app" class="rounded px-3 py-1" :class="tab === 'app' ? 'bg-slate-900 text-white' : 'text-slate-600'" @click="pick('app')">App.vue + ThreadSidebar.vue</button>
        <button type="button" data-tab="pagination" class="rounded px-3 py-1" :class="tab === 'pagination' ? 'bg-slate-900 text-white' : 'text-slate-600'" @click="pick('pagination')">Pagination snippet</button>
      </nav>
      <div class="min-h-0 flex-1 overflow-hidden">
        <App v-if="tab === 'app'" />
        <!-- harness: a provider pair for the untitled pagination snippet -->
        <CopilotKitProvider v-else runtime-url="/api/pages/headless-threads">
          <CopilotChatConfigurationProvider agent-id="my-agent">
            <div class="p-6 text-sm">
              <LoadMore />
            </div>
          </CopilotChatConfigurationProvider>
        </CopilotKitProvider>
      </div>
    </div>
  </DemoFrame>
</template>

<style scoped>
/* The page's sidebar is unstyled; give its list a width and its buttons a border so they are visible. */
.harness-ht :deep(ul) {
  width: 18rem;
  flex-shrink: 0;
  overflow: auto;
  border-right: 1px solid #e2e8f0;
  padding: 0.5rem;
  font-size: 0.8rem;
}
.harness-ht :deep(ul button) {
  margin: 0.125rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.25rem;
  padding: 0.125rem 0.375rem;
}
</style>
