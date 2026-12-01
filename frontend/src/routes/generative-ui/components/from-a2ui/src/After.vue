<!--
  Adopt from A2UI — "Before and after", Vue tab, "After". Opening tag verbatim
  (runtime URL → this route's runtime); imports, closing tag and chat are harness.
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2"; // harness
import { appUI } from "./app-ui"; // harness
</script>

<template>
  <!-- #region after -->
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-from-a2ui" :generativeUI="{ ui: appUI }">
  <!-- #endregion -->
    <div style="height: 100%"><CopilotChat /></div>
  </CopilotKitProvider>
</template>
