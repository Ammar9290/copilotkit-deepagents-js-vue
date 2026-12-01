<!--
  Components as Tools — the page's src/App.vue, verbatim except the runtime
  URL: the page prints `/api/copilotkit` (here the Quickstart's BuiltInAgent
  runtime); this route's runtime is /api/pages/generative-ui-tool-based.
-->
<!-- #region app -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- harness: runtime-url — page prints "/api/copilotkit" -->
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-tool-based">
    <AgentExperience />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
