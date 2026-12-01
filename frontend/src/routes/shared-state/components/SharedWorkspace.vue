<!--
  Shared State — src/components/SharedWorkspace.vue.
  The page prints TWO snippets with this same file title: "Reading agent state"
  (a full SFC) and "Writing agent state" (a second <script setup> + <template>
  that uses `agent` and `WorkspaceState` without declaring them). An SFC can
  hold only one of each, so the reader has to merge them.
  harness: merged — snippet 1 verbatim, with snippet 2's `setTone` appended to
  the script and its <button> appended to the template. No other change.
-->
<!-- #region shared-workspace -->
<script setup lang="ts">
import { computed } from "vue";
import { useAgent, UseAgentUpdate } from "@copilotkit/vue/v2";

type WorkspaceState = {
  notes?: string[];
  preferences?: { tone?: string };
};

const { agent } = useAgent({
  agentId: "workspace",
  updates: [UseAgentUpdate.OnStateChanged],
});
const state = computed(
  () => (agent.value?.state ?? {}) as WorkspaceState,
);

// harness: from the "Writing agent state" snippet
function setTone(tone: string) {
  const current = agent.value;
  if (!current) return;

  const previous = (current.state ?? {}) as WorkspaceState;
  current.setState({
    ...previous,
    preferences: { ...previous.preferences, tone },
  });
}
</script>

<template>
  <ul>
    <li v-for="note in state.notes ?? []" :key="note">{{ note }}</li>
  </ul>
  <!-- harness: from the "Writing agent state" snippet -->
  <button @click="setTone('concise')">Prefer concise answers</button>
</template>
<!-- #endregion -->
