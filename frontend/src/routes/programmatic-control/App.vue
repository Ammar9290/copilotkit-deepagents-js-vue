<!--
  Programmatic Control — src/App.vue, verbatim except the marked harness lines.
-->
<!-- #region programmatic-app -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentTrigger from "./components/AgentTrigger.vue";
import RunEvents from "./components/RunEvents.vue"; // harness: the subscribe snippet + a visible log
</script>

<template>
  <!-- harness: runtime-url was "/api/copilotkit" on the page -->
  <CopilotKitProvider runtime-url="/api/pages/programmatic-control">
    <AgentTrigger />
    <RunEvents /><!-- harness -->
  </CopilotKitProvider>
</template>
<!-- #endregion -->
