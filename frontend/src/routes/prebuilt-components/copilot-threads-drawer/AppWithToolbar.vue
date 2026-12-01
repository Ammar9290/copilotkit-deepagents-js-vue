<!--
  Threads Drawer — "src/App.vue with a toolbar button", verbatim except
  runtime-url. Renamed AppWithToolbar.vue so it can sit beside App.vue.
-->
<!-- #region drawer-app-toolbar -->
<script setup lang="ts">
import {
  CopilotChat,
  CopilotChatConfigurationProvider,
  CopilotKitProvider,
  CopilotThreadsDrawer,
} from "@copilotkit/vue/v2";
import NewConversationButton from "./components/NewConversationButton.vue";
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
        <main style="flex: 1; display: flex; flex-direction: column">
          <header><NewConversationButton /></header>
          <CopilotChat />
        </main>
      </div>
    </CopilotChatConfigurationProvider>
  </CopilotKitProvider>
</template>
<!-- #endregion -->
