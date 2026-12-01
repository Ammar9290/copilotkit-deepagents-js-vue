<!--
  Copilot Runtime — "Connecting to an AG-UI agent directly", the page's
  src/App.vue verbatim. `https://my-agent.example.com` is a placeholder and
  `YourApp` is undefined, as above.
-->
<!-- #region app-direct -->
<script setup lang="ts">
import { HttpAgent } from "@ag-ui/client";
import { CopilotKitProvider } from "@copilotkit/vue/v2";

const myAgent = new HttpAgent({
  url: "https://my-agent.example.com",
});
</script>

<template>
  <CopilotKitProvider :agents__unsafe_dev_only="{ 'my-agent': myAgent }">
    <YourApp />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
