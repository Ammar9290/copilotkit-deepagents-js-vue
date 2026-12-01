<!--
  Slots — https://docs.copilotkit.ai/vue/deepagents/custom-look-and-feel/slots
  "Welcome screen slot", SupportChat.vue verbatim. (The page prints a second,
  different file under the same name — see SupportChatAssistant.vue.)
-->
<!-- #region slots-welcome -->
<script setup lang="ts">
import { CopilotChat } from "@copilotkit/vue/v2";
</script>

<template>
  <CopilotChat>
    <template #welcome-screen="{ onSubmitMessage }">
      <section class="welcome-card">
        <h2>How can we help?</h2>
        <button type="button" @click="onSubmitMessage('Show my open tickets')">
          Show my open tickets
        </button>
      </section>
    </template>
  </CopilotChat>
</template>
<!-- #endregion -->
