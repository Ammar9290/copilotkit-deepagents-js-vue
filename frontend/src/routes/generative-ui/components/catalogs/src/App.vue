<!--
  harness: the Catalogs page prints only the provider's opening tag
  (`<CopilotKitProvider runtime-url="/api/copilotkit" :generativeUI="{ ui: shopUI }">`).
  This file closes it, imports shopUI, and adds a chat. The runtime URL is this
  route's runtime instead of /api/copilotkit.
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { shopUI } from "./shop-ui";
</script>

<template>
  <!-- #region provider -->
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-catalogs" :generativeUI="{ ui: shopUI }">
  <!-- #endregion -->
    <div style="height: 100%">
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
