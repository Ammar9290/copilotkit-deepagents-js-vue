<!-- Agent Read-Only Context — src/App.vue, verbatim except the runtime-url (harness). -->
<!-- #region app -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import WorkspaceContext from "./components/WorkspaceContext.vue";
</script>

<template>
  <!-- harness: runtime-url="/api/copilotkit" → this page's runtime -->
  <CopilotKitProvider runtime-url="/api/pages/shared-state-agent-readonly">
    <WorkspaceContext />
    <CopilotChat />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
