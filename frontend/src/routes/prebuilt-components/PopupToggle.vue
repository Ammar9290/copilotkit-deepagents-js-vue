<!--
  Open, close, and feedback — https://docs.copilotkit.ai/vue/deepagents/prebuilt-components/chat-controls
  "Programmatically open or close chat" — the page titles it App.vue, but it
  has no CopilotKitProvider and no stylesheet import, so it cannot be an app
  root. Verbatim; Demo.vue wraps it in a provider (harness).
-->
<!-- #region chat-controls-toggle -->
<script setup lang="ts">
import { CopilotPopup } from "@copilotkit/vue/v2";
</script>

<template>
  <CopilotPopup agent-id="my-agent">
    <template #toggle-button="{ isOpen, toggle }">
      <button type="button" @click="toggle">
        {{ isOpen ? "Close chat" : "Ask the assistant" }}
      </button>
    </template>
  </CopilotPopup>
</template>
<!-- #endregion -->
