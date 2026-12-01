<!--
  Open, close, and feedback — "Capture message feedback", ChatWithFeedback.vue
  verbatim. `analytics` is never imported or declared on the page.
-->
<!-- #region chat-controls-feedback -->
<script setup lang="ts">
import {
  CopilotChat,
  CopilotChatAssistantMessage,
  CopilotChatMessageView,
} from "@copilotkit/vue/v2";

function recordFeedback(message: { id: string }, value: "up" | "down") {
  analytics.track("feedback", { messageId: message.id, value });
}
</script>

<template>
  <CopilotChat>
    <template #message-view="{ messages, isRunning }">
      <CopilotChatMessageView :messages="messages" :is-running="isRunning">
        <template #assistant-message="{ message, messages: allMessages, isRunning: running }">
          <CopilotChatAssistantMessage
            :message="message"
            :messages="allMessages"
            :is-running="running"
            @thumbs-up="recordFeedback($event, 'up')"
            @thumbs-down="recordFeedback($event, 'down')"
          />
        </template>
      </CopilotChatMessageView>
    </template>
  </CopilotChat>
</template>
<!-- #endregion -->
