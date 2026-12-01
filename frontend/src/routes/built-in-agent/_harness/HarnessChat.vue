<script setup lang="ts">
/**
 * harness: the Vue Quickstart's provider + chat shape, pointed at one page
 * runtime, with an agent picker when the page registers several agents. Used
 * by pages that print no Vue code of their own. Not doc code.
 */
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { ref } from "vue";

const props = defineProps<{
  runtimeUrl: string;
  agents?: { id: string; label: string }[];
  headers?: Record<string, string>;
}>();
const agentId = ref(props.agents?.[0]?.id ?? "default");
// harness: CopilotChat renders nothing when a run ends in RUN_ERROR, so the
// demo prints what the provider reports through onError.
const errors = ref<string[]>([]);
function onError(e: { error: Error; code: string }) {
  errors.value = [...errors.value.slice(-2), `${e.code}: ${e.error?.message ?? String(e.error)}`];
}
</script>

<template>
  <div class="flex h-full flex-col">
    <div v-if="agents && agents.length > 1" class="flex flex-wrap items-center gap-1 border-b border-slate-200 px-3 py-1.5 text-xs dark:border-slate-800">
      <span class="mr-1 text-slate-500">agent:</span>
      <button
        v-for="a in agents"
        :key="a.id"
        type="button"
        class="rounded border px-2 py-0.5"
        :class="a.id === agentId ? 'border-[var(--accent)] bg-[var(--accent)] text-white' : 'border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300'"
        @click="agentId = a.id"
      >
        {{ a.label }}
      </button>
    </div>
    <div class="min-h-0 flex-1">
      <CopilotKitProvider :runtime-url="runtimeUrl" :headers="headers" @error="onError">
        <div class="h-full"><CopilotChat :key="agentId" :agent-id="agentId" /></div>
      </CopilotKitProvider>
    </div>
    <div v-if="errors.length" class="border-t border-red-200 bg-red-50 px-3 py-2 font-mono text-xs text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
      <div class="mb-0.5 font-sans font-semibold">Run errors reported to the provider (harness onError — the chat itself shows none)</div>
      <div v-for="(e, i) in errors" :key="i">{{ e }}</div>
    </div>
    <slot />
  </div>
</template>
