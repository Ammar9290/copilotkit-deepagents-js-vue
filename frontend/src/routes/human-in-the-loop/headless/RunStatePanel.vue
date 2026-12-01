<!--
  harness: not the page's. Shows what the page's panel does not: whether the
  run is going, the transcript, the agent's state (`agentName` is where the
  resolve payload lands) and any RUN_ERROR — the page's UI drops run errors
  silently — so a viewer can tell whether resolving resumed the run.
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";
import { useAgent } from "@copilotkit/vue/v2";

const props = withDefaults(defineProps<{ agentId?: string }>(), { agentId: "interrupt-headless" });
const { agent } = useAgent({ agentId: props.agentId });

const lastError = ref<string | null>(null);
let unsub: (() => void) | undefined;
watch(
  agent,
  (a) => {
    unsub?.();
    unsub = a?.subscribe({
      onRunStartedEvent: () => {
        lastError.value = null;
      },
      onRunErrorEvent: ({ event }) => {
        lastError.value = event.message;
      },
    }).unsubscribe;
  },
  { immediate: true },
);
onBeforeUnmount(() => unsub?.());

const lines = computed(() =>
  (agent.value?.messages ?? []).map((m) => {
    const c = (m as { content?: unknown }).content;
    return `${m.role}: ${typeof c === "string" ? c : JSON.stringify(c ?? "")}`;
  }),
);
const agentName = computed(() => JSON.stringify((agent.value?.state as Record<string, unknown> | undefined)?.agentName));
</script>

<template>
  <div data-harness="run-state" class="m-3 rounded border border-dashed border-slate-400 p-3 text-xs text-slate-600 dark:text-slate-300">
    <p class="font-semibold">
      harness · agent {{ agentId }} · running: {{ agent?.isRunning ? "yes" : "no" }} · state.agentName = {{ agentName ?? "undefined" }}
    </p>
    <p v-if="lastError" data-harness="run-error" class="mt-1 font-semibold text-red-600">RUN_ERROR: {{ lastError }}</p>
    <ul class="mt-1 list-disc pl-4">
      <li v-for="(l, i) in lines" :key="i" class="whitespace-pre-wrap">{{ l }}</li>
    </ul>
  </div>
</template>
