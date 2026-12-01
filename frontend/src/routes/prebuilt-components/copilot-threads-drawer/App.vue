<!--
  Threads Drawer — https://docs.copilotkit.ai/vue/deepagents/prebuilt-components/copilot-threads-drawer
  "Set up the Threads Drawer" src/App.vue, verbatim except runtime-url.
  `public-license-key="ck_pub_..."` is kept exactly as printed (a placeholder).
-->
<!-- #region drawer-app -->
<script setup lang="ts">
import {
  CopilotChat,
  CopilotChatConfigurationProvider,
  CopilotKitProvider,
  CopilotThreadsDrawer,
} from "@copilotkit/vue/v2";
import "@copilotkit/vue/styles.css";
</script>

<template>
  <!-- harness: runtime-url was "/api/copilotkit" on the page -->
  <CopilotKitProvider
    runtime-url="/api/pages/prebuilt-components-copilot-threads-drawer"
    public-license-key="ck_pub_..."
  >
    <CopilotChatConfigurationProvider agent-id="support">
      <div style="display: flex; height: 100dvh">
        <CopilotThreadsDrawer />
        <CopilotChat />
      </div>
    </CopilotChatConfigurationProvider>
  </CopilotKitProvider>
</template>
<!-- #endregion -->
