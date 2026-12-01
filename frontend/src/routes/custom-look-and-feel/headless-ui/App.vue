<!--
  Fully Headless UI — the "Render it below the runtime provider" fragment.
  The page prints only the template lines; harness adds the <script setup>
  imports and changes runtime-url (was "/api/copilotkit").
-->
<script setup lang="ts">
// harness: imports the fragment needs
import { CopilotChatConfigurationProvider, CopilotKitProvider } from "@copilotkit/vue/v2";
import HeadlessChat from "./HeadlessChat.vue";
import RenderedMessages from "./RenderedMessages.vue"; // harness: the "Complete example" beside it
</script>

<template>
<!-- #region headless-app -->
<CopilotKitProvider runtime-url="/api/pages/custom-look-and-feel-headless-ui"><!-- harness: runtime-url -->
  <CopilotChatConfigurationProvider agent-id="my-agent">
    <HeadlessChat />
    <!-- harness: below, not on the page -->
    <hr data-harness="separator" />
    <p data-harness="label">RenderedMessages.vue (same agent):</p>
    <RenderedMessages />
  </CopilotChatConfigurationProvider>
</CopilotKitProvider>
<!-- #endregion -->
</template>
