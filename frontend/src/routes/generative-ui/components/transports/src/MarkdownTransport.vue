<!--
  Transports — "Markdown transport", Vue tab. Opening tag verbatim (runtime
  URL → this route's runtime); the rest is harness.
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2"; // harness
import { standardUI } from "@copilotkit/vue/v2/generative-ui"; // harness
</script>

<template>
  <!-- #region markdown -->
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-transports" :generativeUI="{ ui: standardUI, transport: 'markdown' }">
  <!-- #endregion -->
    <div style="height: 100%"><CopilotChat /></div>
  </CopilotKitProvider>
</template>
