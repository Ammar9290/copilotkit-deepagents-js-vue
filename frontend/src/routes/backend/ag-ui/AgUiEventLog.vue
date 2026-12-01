<script setup lang="ts">
/**
 * harness: the AG-UI page says the resolved agent is an AbstractAgent you can
 * subscribe to, but its Vue snippets are missing. This is the minimal Vue
 * version: `useAgent()` from @copilotkit/vue/v2, then `agent.subscribe({
 * onEvent })`, printing every protocol event the frontend proxy receives.
 */
import type { BaseEvent } from "@ag-ui/client";
import { useAgent } from "@copilotkit/vue/v2";
import { onBeforeUnmount, ref, watch } from "vue";

const props = defineProps<{ agentId: string }>();
const { agent } = useAgent({ agentId: props.agentId });

interface Row { n: number; at: string; type: string; json: string }
const rows = ref<Row[]>([]);
let n = 0;
let unsubscribe: (() => void) | undefined;

watch(
  agent,
  (a) => {
    unsubscribe?.();
    unsubscribe = undefined;
    if (!a) return;
    const sub = a.subscribe({
      onEvent: ({ event }: { event: BaseEvent }) => {
        const { type, ...rest } = event as BaseEvent & Record<string, unknown>;
        delete (rest as Record<string, unknown>).rawEvent;
        rows.value = [
          ...rows.value.slice(-199),
          { n: ++n, at: new Date().toISOString().slice(11, 23), type: String(type), json: JSON.stringify(rest) },
        ];
      },
    });
    unsubscribe = () => sub.unsubscribe();
  },
  { immediate: true },
);
onBeforeUnmount(() => unsubscribe?.());

const color = (t: string) =>
  t.startsWith("RUN_ERROR") ? "text-red-600" : t.startsWith("RUN") ? "text-violet-600" : t.startsWith("TOOL") ? "text-amber-600" : t.startsWith("TEXT") ? "text-emerald-600" : "text-sky-600";
</script>

<template>
  <div class="flex h-full flex-col text-xs">
    <div class="flex items-center justify-between border-b border-slate-200 px-3 py-1.5 dark:border-slate-800">
      <span class="font-semibold text-slate-700 dark:text-slate-200">Raw AG-UI events — agent “{{ agentId }}” (harness: useAgent + subscribe)</span>
      <button type="button" class="rounded border border-slate-300 px-2 py-0.5 dark:border-slate-700" @click="rows = []">clear</button>
    </div>
    <div class="min-h-0 flex-1 overflow-auto px-3 py-2 font-mono text-[11px]">
      <div v-if="!rows.length" class="text-slate-400">No events yet — send a message.</div>
      <div v-for="r in rows" :key="r.n" class="border-b border-slate-100 py-0.5 dark:border-slate-900">
        <span class="text-slate-400">{{ r.at }}</span>
        <span class="ml-2 font-semibold" :class="color(r.type)">{{ r.type }}</span>
        <span class="ml-2 break-all text-slate-600 dark:text-slate-300">{{ r.json.length > 260 ? r.json.slice(0, 260) + " …" : r.json }}</span>
      </div>
    </div>
  </div>
</template>
