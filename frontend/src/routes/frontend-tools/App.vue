<!-- Frontend Tools — src/App.vue, verbatim except the runtime-url (harness). -->
<!-- #region app -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import DashboardAgent from "./components/DashboardAgent.vue";
</script>

<template>
  <!-- harness: runtime-url="/api/copilotkit" → this page's runtime -->
  <CopilotKitProvider runtime-url="/api/pages/frontend-tools">
    <DashboardAgent />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
