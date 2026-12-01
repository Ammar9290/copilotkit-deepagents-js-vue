<!--
  CopilotSidebar — https://docs.copilotkit.ai/vue/deepagents/prebuilt-components/sidebar
  The page's App.vue (renamed SidebarApp.vue beside the others), verbatim
  except the two marked harness lines (runtime-url, StarterSuggestions).
-->
<!-- #region prebuilt-sidebar-app -->
<script setup lang="ts">
import { CopilotKitProvider, CopilotSidebar } from "@copilotkit/vue/v2";
import "@copilotkit/vue/styles.css";
import StarterSuggestions from "./StarterSuggestions.vue"; // harness
</script>

<template>
  <!-- harness: runtime-url was "/api/copilotkit" on the page -->
  <CopilotKitProvider runtime-url="/api/pages/prebuilt-components">
    <StarterSuggestions /><!-- harness -->
    <main><!-- Your application --></main>
    <CopilotSidebar agent-id="my-agent" :default-open="false" />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
