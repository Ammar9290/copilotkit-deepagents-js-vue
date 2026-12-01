<!-- Governed Action Approval UI — src/App.vue, verbatim except the runtime-url (harness). -->
<!-- #region app -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import GovernedActionApproval from "./components/GovernedActionApproval.vue";
import GovernedActionTool from "./components/GovernedActionTool.vue";
</script>

<template>
  <!-- harness: runtime-url="/api/copilotkit" → this page's runtime -->
  <CopilotKitProvider runtime-url="/api/pages/human-in-the-loop-governed-actions">
    <GovernedActionApproval />
    <GovernedActionTool />
    <CopilotChat />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
