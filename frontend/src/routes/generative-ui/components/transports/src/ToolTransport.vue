<!--
  Transports — "Tool transport", Vue tab. The page prints only the opening tag;
  the imports, closing tag and chat are harness, and the runtime URL is this
  route's runtime instead of /api/copilotkit.
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2"; // harness
import { standardUI } from "@copilotkit/vue/v2/generative-ui"; // harness
</script>

<template>
  <!-- #region tool -->
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-transports" :generativeUI="{ ui: standardUI }">
  <!-- #endregion -->
    <div style="height: 100%"><CopilotChat /></div>
  </CopilotKitProvider>
</template>
