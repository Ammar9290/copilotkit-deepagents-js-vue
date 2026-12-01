<script setup lang="ts">
import { computed, type Component } from "vue";
import { useRoute, useRouter } from "vue-router";

import DemoFrame from "@/components/DemoFrame.vue";
import { CopilotKitProvider } from "@copilotkit/vue/v2";

import CustomComponents from "./CustomComponents.vue";
import Disclaimer from "./Disclaimer.vue";
import Labels from "./Labels.vue";
import PropsOverride from "./PropsOverride.vue";
import SupportChat from "./SupportChat.vue";
import SupportChatAssistant from "./SupportChatAssistant.vue";
import TailwindClasses from "./TailwindClasses.vue";
import ThreeLevels from "./ThreeLevels.vue";
import TwoLevels from "./TwoLevels.vue";

/** One tab per snippet on the page, in page order. `?tab=` selects one. */
const TABS: { id: string; label: string; comp: Component }[] = [
  { id: "welcome", label: "Welcome screen", comp: SupportChat },
  { id: "assistant", label: "Assistant message", comp: SupportChatAssistant },
  { id: "disclaimer", label: "Disclaimer", comp: Disclaimer },
  { id: "tailwind", label: "Tailwind classes", comp: TailwindClasses },
  { id: "props", label: "Props override", comp: PropsOverride },
  { id: "custom", label: "Custom component", comp: CustomComponents },
  { id: "two", label: "Two levels", comp: TwoLevels },
  { id: "three", label: "Three levels", comp: ThreeLevels },
  { id: "labels", label: "Labels", comp: Labels },
];

const route = useRoute();
const router = useRouter();
const current = computed(() => TABS.find((t) => t.id === route.query.tab) ?? TABS[0]!);
function pick(id: string) {
  router.replace({ query: { ...route.query, tab: id } });
}
</script>

<template>
  <DemoFrame parent-path="/custom-look-and-feel/slots" subtitle="agent: default → sample_agent · /api/pages/custom-look-and-feel-slots">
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
      <!-- harness: the page never shows a provider; each tab gets a fresh one -->
      <CopilotKitProvider :key="current.id" runtime-url="/api/pages/custom-look-and-feel-slots">
        <div class="min-h-0 flex-1 overflow-hidden">
          <component :is="current.comp" />
        </div>
      </CopilotKitProvider>
    </div>
  </DemoFrame>
</template>
