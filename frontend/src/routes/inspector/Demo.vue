<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import DemoFrame from "@/components/DemoFrame.vue";

import App from "./App.vue";

const route = useRoute();
const router = useRouter();
const disabled = computed(() => route.query.inspector === "off");
function set(off: boolean) {
  router.replace({ query: off ? { inspector: "off" } : {} });
}
</script>

<template>
  <DemoFrame parent-path="/inspector" subtitle="agent: default → sample_agent · /api/pages/inspector · launcher: top-right corner">
    <div class="flex h-full flex-col">
      <nav class="flex shrink-0 gap-1 border-b border-slate-200 px-3 py-1.5 text-sm dark:border-slate-800">
        <button type="button" data-tab="on" class="rounded px-3 py-1" :class="!disabled ? 'bg-slate-900 text-white' : 'text-slate-600'" @click="set(false)">Inspector on (default)</button>
        <button type="button" data-tab="off" class="rounded px-3 py-1" :class="disabled ? 'bg-slate-900 text-white' : 'text-slate-600'" @click="set(true)">:enable-inspector="false"</button>
      </nav>
      <div class="min-h-0 flex-1 overflow-hidden">
        <App :key="String(disabled)" :disabled="disabled" />
      </div>
    </div>
  </DemoFrame>
</template>
