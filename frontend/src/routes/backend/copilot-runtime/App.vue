<!--
  Copilot Runtime — https://docs.copilotkit.ai/vue/deepagents/backend/copilot-runtime
  The page's src/App.vue ("Then point your frontend at the endpoint"),
  verbatim except the runtime URL. `YourApp` is never defined, imported or
  registered by the page, so Vue warns `Failed to resolve component: YourApp`
  and renders an empty <yourapp> element.
-->
<!-- #region app -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <!-- harness: runtime-url="/api/copilotkit" → this page's runtime -->
  <CopilotKitProvider runtime-url="/api/pages/backend-copilot-runtime">
    <YourApp />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
