<!--
  MCP Apps — "Trusted widget configuration", verbatim (the page gives it no
  filename). Not mounted by the demo; kept so it is type-checked.
-->
<!-- #region trusted -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <CopilotKitProvider
    runtime-url="/api/copilotkit"
    :mcp-apps="{ allowSameOriginFallback: true }"
  >
    <CopilotChat />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
