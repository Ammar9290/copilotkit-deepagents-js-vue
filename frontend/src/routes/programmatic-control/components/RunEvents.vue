<!--
  Programmatic Control — "Subscribing to agent events". The page prints a bare
  `ts` block that uses an `agent` it never declares and has no component to
  live in. harness: the <script setup> shell, the `useAgent({ agentId: "sales" })`
  line, and the on-screen log (the snippet only console.logs, so nothing is
  visible) are added. The watch() block is verbatim.
-->
<script setup lang="ts">
import { computed, ref } from "vue";
import { useAgent } from "@copilotkit/vue/v2";

// harness: the snippet's `agent` is never declared on the page
const { agent } = useAgent({ agentId: "sales" });

// harness: mirror console.log/console.error to the screen so the events are visible
const log = ref<string[]>([]);
const console = {
  log: (...a: unknown[]) => { log.value.push(a.map(String).join(" ")); globalThis.console.log(...a); },
  error: (...a: unknown[]) => { log.value.push("error: " + a.map(String).join(" ")); globalThis.console.error(...a); },
};
const messages = computed(() => agent.value?.messages ?? []);

// #region run-events
import { watch } from "vue";

watch(
  agent,
  (current, _previous, onCleanup) => {
    if (!current) return;
    const subscription = current.subscribe({
      onRunStartedEvent: () => console.log("started"),
      onRunFinalized: () => console.log("done"),
      onRunFailed: ({ error }) => console.error(error),
    });
    onCleanup(() => subscription.unsubscribe());
  },
  { immediate: true },
);
// #endregion
</script>

<template>
  <div data-harness="run-events">
    <p><strong>agent.subscribe log</strong> (harness view): {{ log.length ? log.join(" → ") : "—" }}</p>
    <p><strong>agent.messages</strong> (harness view — AgentTrigger shows nothing):</p>
    <ol>
      <li v-for="m in messages" :key="m.id">
        <em>{{ m.role }}:</em> {{ typeof m.content === "string" ? m.content : JSON.stringify(m.content ?? (m as any).toolCalls) }}
      </li>
    </ol>
  </div>
</template>
