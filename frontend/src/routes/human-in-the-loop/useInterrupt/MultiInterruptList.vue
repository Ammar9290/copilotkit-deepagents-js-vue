<!--
  useInterrupt — "Multi-interrupt behavior".
  The page prints only a <template>; it never says where `slotProps` comes
  from. The template below is verbatim.
  harness: the <script setup> takes `slotProps` from the ApprovalPanel.vue
  call just above it on the page (`useInterrupt({ renderInChat: false })`),
  and a chat (default agent) is added so a run can be started.
-->
<script setup lang="ts">
import { CopilotChat, useInterrupt } from "@copilotkit/vue/v2"; // harness

const { slotProps } = useInterrupt({ renderInChat: false }); // harness: from ApprovalPanel.vue
</script>

<!-- #region multi -->
<template>
  <ul v-if="slotProps">
    <li v-for="item in slotProps.interrupts" :key="item.id">
      {{ item.message }}
      <button @click="slotProps.resolve({ ok: true }, item.id)">Approve</button>
      <button @click="slotProps.cancel(item.id)">Cancel</button>
    </li>
  </ul>
  <!-- harness: the following lines are not the page's -->
  <p data-harness="list-state" class="m-2 rounded border border-dashed border-slate-400 p-2 text-xs">
    harness · slotProps {{ slotProps ? "set" : "null" }} · interrupts.length = {{ slotProps?.interrupts.length ?? "—" }} · event.value = {{ slotProps ? JSON.stringify(slotProps.event.value) : "—" }}
  </p>
  <div class="h-[70vh]"><CopilotChat /></div>
</template>
<!-- #endregion -->
