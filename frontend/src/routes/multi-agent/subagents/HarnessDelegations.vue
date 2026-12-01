<!-- harness: raw state probe — not doc code (the page prints no Vue). -->
<script setup lang="ts">
import { computed } from "vue";
import { useAgent, UseAgentUpdate } from "@copilotkit/vue/v2";

type Delegation = { id: string; sub_agent: string; task: string; status: string; result: string };

const { agent } = useAgent({ updates: [UseAgentUpdate.OnStateChanged] });
const delegations = computed(
  () => ((agent.value?.state ?? {}) as { delegations?: Delegation[] }).delegations ?? [],
);
</script>

<template>
  <details open class="mb-2 rounded border border-dashed border-amber-400 p-2 text-xs" data-testid="harness-delegations">
    <summary class="cursor-pointer font-semibold text-amber-700 dark:text-amber-400">
      harness probe — agent.state.delegations ({{ delegations.length }})
    </summary>
    <ol class="mt-1 list-decimal space-y-1 pl-5">
      <li v-for="d in delegations" :key="d.id">
        <code>{{ d.sub_agent }}</code> — {{ d.task.slice(0, 80) }}<span class="text-slate-500"> → {{ d.result.slice(0, 100) }}…</span>
      </li>
    </ol>
  </details>
</template>
