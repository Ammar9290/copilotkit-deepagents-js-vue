<!--
  harness: NOT doc code. The Sub-Agents page prints no Vue (its "Rendering a
  live delegation log" section is empty). This is a bare chat plus a raw dump
  of `agent.state.delegations`, only so the route can show whether the TS
  backend's delegations reach the browser at all. It is not a port of the
  page's (missing) delegation log.
-->
<!-- #region app -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import HarnessDelegations from "./HarnessDelegations.vue";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/multi-agent-subagents">
    <HarnessDelegations />
    <CopilotChat />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
