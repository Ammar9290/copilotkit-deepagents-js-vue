<!--
  MCP Apps — the page's src/App.vue ("No frontend renderer needed"), verbatim
  except the runtime URL: the page prints `/api/copilotkit`; this route's
  runtime is /api/pages/generative-ui-mcp-apps.
-->
<!-- #region app -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <!-- harness: runtime-url — page prints "/api/copilotkit" -->
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-mcp-apps">
    <main style="height: 100dvh"><CopilotChat /></main>
  </CopilotKitProvider>
</template>
<!-- #endregion -->
