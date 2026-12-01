<!-- Render agent state in your app — src/App.vue, verbatim except the runtime-url (harness). -->
<!-- #region app -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import Canvas from "./components/Canvas.vue";
</script>

<template>
  <!-- harness: runtime-url="/api/copilotkit" → this page's runtime -->
  <CopilotKitProvider runtime-url="/api/pages/shared-state-rendering-in-app">
    <div class="app-shell">
      <Canvas />
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
<!-- #endregion -->
