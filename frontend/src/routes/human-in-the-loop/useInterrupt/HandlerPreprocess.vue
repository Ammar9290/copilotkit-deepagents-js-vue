<!--
  useInterrupt — "Preprocess with `handler`".
  The page prints only a script fragment. The useInterrupt call is verbatim.
  `lookupUserDepartment` is called but never defined or imported anywhere on
  the page — it stays undefined here (vue-tsc: Cannot find name; at runtime
  a ReferenceError inside the handler).
  harness: the <script setup> wrapper, the imports, `readValue` copied from
  the previous sample (the fragment's own comment says to), and the template:
  a chat to start a run plus a dashed panel dumping `slotProps`, because the
  page renders nothing with `slotProps` here.
-->
<script setup lang="ts">
import { CopilotChat, useInterrupt } from "@copilotkit/vue/v2"; // harness

// harness: "readValue is the helper from the previous sample" — copied verbatim from that sample
function readValue(value: unknown): Record<string, unknown> {
  if (typeof value !== "string") return (value ?? {}) as Record<string, unknown>;
  try {
    return JSON.parse(value) as Record<string, unknown>;
  } catch {
    return {};
  }
}

// #region handler
const { slotProps } = useInterrupt({
  agentId: "gen-ui-interrupt",
  renderInChat: false,
  handler: async ({ event, resolve }) => {
    const department = await lookupUserDepartment();
    // readValue is the helper from the previous sample.
    const required = readValue(event.value).accessDepartment;

    if (required === department || department === "admin") {
      await resolve({ code: "AUTH_BY_DEPARTMENT" });
      return;
    }

    return { department };
  },
});
// #endregion
</script>

<template>
  <!-- harness: layout, chat to start the run, raw slotProps panel -->
  <div class="flex h-full flex-col">
    <pre data-harness="slot-props" class="m-2 max-h-40 shrink-0 overflow-auto rounded border border-dashed border-slate-400 p-2 text-xs">harness · slotProps = {{ slotProps ? JSON.stringify({ event: slotProps.event, result: slotProps.result, interrupt: slotProps.interrupt }, null, 1) : "null" }}</pre>
    <div class="min-h-0 flex-1"><CopilotChat agent-id="gen-ui-interrupt" /></div>
  </div>
</template>
