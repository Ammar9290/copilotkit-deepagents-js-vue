<!--
  useInterrupt — "Multiple interrupts? Add a type and gate with `enabled`".
  The page prints only a <script> fragment (no file name, no template). The
  script below is verbatim.
  harness: the <script setup lang="ts"> wrapper, the CopilotChat import, and
  the template. The page does not say where the two gated interrupts render;
  with the default renderInChat: true they publish to the chat's #interrupt
  slot, so the harness gives the chat a slot that prints the raw event — no
  buttons, because the page shows none for these shapes.
-->
<script setup lang="ts">
import { CopilotChat } from "@copilotkit/vue/v2"; // harness
import { useInterrupt } from "@copilotkit/vue/v2"; // harness: the fragment calls useInterrupt but has no import

// #region multiple
// The LangGraph adapter sends the interrupt value as a JSON string.
function readValue(value: unknown): Record<string, unknown> {
  if (typeof value !== "string") return (value ?? {}) as Record<string, unknown>;
  try {
    return JSON.parse(value) as Record<string, unknown>;
  } catch {
    return {};
  }
}

useInterrupt({
  agentId: "gen-ui-interrupt",
  enabled: (event) => readValue(event.value).type === "ask",
});

useInterrupt({
  agentId: "gen-ui-interrupt",
  enabled: (event) => readValue(event.value).type === "approval",
});
// #endregion
</script>

<template>
  <!-- harness: chat to start a run, and a slot that shows whatever gets through the gates -->
  <CopilotChat agent-id="gen-ui-interrupt">
    <template #interrupt="{ event }">
      <pre data-harness="interrupt-event" class="m-2 rounded border border-dashed border-slate-400 p-2 text-xs">harness · interrupt reached the slot: {{ JSON.stringify(event) }}</pre>
    </template>
  </CopilotChat>
</template>
