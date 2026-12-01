<!--
  CopilotPopup — https://docs.copilotkit.ai/vue/deepagents/prebuilt-components/popup
  The page's App.vue (renamed PopupApp.vue beside the others), verbatim
  except the two marked harness lines (runtime-url, StarterSuggestions).
-->
<!-- #region prebuilt-popup-app -->
<script setup lang="ts">
import { CopilotKitProvider, CopilotPopup } from "@copilotkit/vue/v2";
import "@copilotkit/vue/styles.css";
import StarterSuggestions from "./StarterSuggestions.vue"; // harness
</script>

<template>
  <!-- harness: runtime-url was "/api/copilotkit" on the page -->
  <CopilotKitProvider runtime-url="/api/pages/prebuilt-components">
    <StarterSuggestions /><!-- harness -->
    <main><!-- Your application --></main>
    <CopilotPopup agent-id="my-agent" :default-open="false" />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
