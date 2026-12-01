<!--
  Components and surfaces — Step 3 "Turn on generative UI", Vue tab, src/App.vue.
  Verbatim except the runtime URL (harness: the page's http://localhost:8200/api/copilotkit
  → this route's own runtime, proxied by Vite).
-->
<!-- #region components-app -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <CopilotKitProvider
    runtime-url="/api/pages/generative-ui-components"
    :generativeUI="{ ui: standardUI }"
  >
    <div style="height: 100vh">
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
<!-- #endregion -->
