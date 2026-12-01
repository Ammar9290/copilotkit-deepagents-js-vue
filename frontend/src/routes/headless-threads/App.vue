<!--
  Headless Threads — "Switch between threads" src/App.vue, verbatim except
  runtime-url. LoadMore is NOT mounted here: the page never says where it goes,
  and it throws `useThreads is not defined` (see Demo.vue's second tab).
-->
<!-- #region headless-threads-app -->
<script setup lang="ts">
import {
  CopilotChat,
  CopilotChatConfigurationProvider,
  CopilotKitProvider,
} from "@copilotkit/vue/v2";
import ThreadSidebar from "./components/ThreadSidebar.vue";
</script>

<template>
  <!-- harness: runtime-url was "/api/copilotkit" on the page -->
  <CopilotKitProvider runtime-url="/api/pages/headless-threads">
    <CopilotChatConfigurationProvider agent-id="my-agent">
      <div class="flex" style="height: 100dvh">
        <ThreadSidebar />
        <CopilotChat />
      </div>
    </CopilotChatConfigurationProvider>
  </CopilotKitProvider>
</template>
<!-- #endregion -->
