<!--
  harness: not the page's. Shows the `researcher` agent's raw state so the
  recording can show what the backend actually streams (`searches`) next to
  what the page's ResearchProgress.vue renders (`status`/`draft`/`completed`/
  `total`, never set).
-->
<script setup lang="ts">
import { computed } from "vue";
import { useAgent, UseAgentUpdate } from "@copilotkit/vue/v2";

const { agent } = useAgent({
  agentId: "researcher",
  updates: [UseAgentUpdate.OnStateChanged, UseAgentUpdate.OnRunStatusChanged],
});

type Search = { query: string; done: boolean };
const state = computed(() => (agent.value?.state ?? {}) as { searches?: Search[] } & Record<string, unknown>);
const keys = computed(() => Object.keys(state.value).filter((k) => !["messages", "copilotkit"].includes(k)));
</script>

<template>
  <div class="mx-4 my-2 rounded-lg border border-dashed border-slate-300 p-3 text-xs dark:border-slate-700">
    <p class="font-semibold uppercase tracking-wide text-slate-500">Harness · raw agent state</p>
    <p class="mt-1 text-slate-600 dark:text-slate-400">
      State keys present: <code>{{ keys.length ? keys.join(", ") : "(none yet)" }}</code>
    </p>
    <ul v-if="state.searches?.length" class="mt-2 space-y-0.5">
      <li v-for="(s, i) in state.searches" :key="i" data-testid="raw-search">
        {{ s.done ? "✅" : "⏳" }} {{ s.query }}
      </li>
    </ul>
  </div>
</template>
