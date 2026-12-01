<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import DemoFrame from "@/components/DemoFrame.vue";
import { CopilotKitProvider } from "@copilotkit/vue/v2";

import App from "./App.vue";
import ChatWithFeedback from "./ChatWithFeedback.vue";
import PopupApp from "./PopupApp.vue";
import PopupToggle from "./PopupToggle.vue";
import SidebarApp from "./SidebarApp.vue";

/**
 * One tab per surface. Each tab mounts that sub-page's App.vue (its own
 * CopilotKitProvider), so only one provider is alive at a time. `?tab=` picks
 * the tab so a recording can open one directly.
 */
const TABS = [
  { id: "chat", label: "CopilotChat" },
  { id: "sidebar", label: "CopilotSidebar" },
  { id: "popup", label: "CopilotPopup" },
  { id: "controls", label: "Chat controls" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const route = useRoute();
const router = useRouter();
const tab = computed<TabId>(() => {
  const q = String(route.query.tab ?? "chat");
  return (TABS.some((t) => t.id === q) ? q : "chat") as TabId;
});
function pick(id: TabId) {
  router.replace({ query: { ...route.query, tab: id } });
}
</script>

<template>
  <DemoFrame parent-path="/prebuilt-components" subtitle="agent: my-agent → sample_agent · /api/pages/prebuilt-components">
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
      <div class="relative min-h-0 flex-1 overflow-hidden">
        <App v-if="tab === 'chat'" :key="'chat'" />
        <div v-else-if="tab === 'sidebar'" :key="'sidebar'" class="h-full p-6 text-sm text-slate-500">
          <p>The page's <code>&lt;main&gt;</code> is an empty comment; the sidebar starts closed (<code>:default-open="false"</code>) — open it with the launcher.</p>
          <SidebarApp />
        </div>
        <div v-else-if="tab === 'popup'" :key="'popup'" class="h-full p-6 text-sm text-slate-500">
          <p>The page's <code>&lt;main&gt;</code> is an empty comment; the popup starts closed — open it with the launcher, bottom right.</p>
          <PopupApp />
        </div>
        <!-- harness: chat-controls' snippets carry no provider; this one is added -->
        <CopilotKitProvider v-else runtime-url="/api/pages/prebuilt-components" :key="'controls'">
          <div class="flex h-full">
            <div class="min-w-0 flex-1 border-r border-slate-200 dark:border-slate-800">
              <ChatWithFeedback />
            </div>
            <div class="w-72 shrink-0 p-4 text-sm text-slate-500">
              <p class="mb-2 font-medium text-slate-700 dark:text-slate-200">PopupToggle.vue (toggle-button slot)</p>
              <PopupToggle />
            </div>
          </div>
        </CopilotKitProvider>
      </div>
    </div>
  </DemoFrame>
</template>
