<!--
  Prebuilt Components — https://docs.copilotkit.ai/vue/deepagents/prebuilt-components
  "Drop-in chat" App.vue, verbatim (the CopilotChat sub-page prints the same
  file byte for byte). Two harness lines, both marked:
    - runtime-url: the page's "/api/copilotkit" -> this page's runtime
    - <StarterSuggestions />: the page's "Starter suggestions" section names
      useConfigureSuggestions but prints no code, and App.vue has no child
      component to call it from.
-->
<!-- #region prebuilt-chat-app -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import "@copilotkit/vue/styles.css";
import StarterSuggestions from "./StarterSuggestions.vue"; // harness: see header
</script>

<template>
  <!-- harness: runtime-url was "/api/copilotkit" on the page -->
  <CopilotKitProvider runtime-url="/api/pages/prebuilt-components">
    <StarterSuggestions /><!-- harness: see header -->
    <CopilotChat agent-id="my-agent" />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
