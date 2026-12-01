<!--
  Slots — "Nested Slots: Two levels deep".
  The page prints only the template fragment below (no <script>, no imports).
  harness: the <script setup> imports and the <template> wrapper are added.
-->
<script setup lang="ts">
// harness: imports the fragment needs
import { CopilotChat, CopilotChatAssistantMessage, CopilotChatMessageView } from "@copilotkit/vue/v2";
// (CustomToolbarAction is never defined or imported on the page — left undefined.)
</script>

<template>
<!-- #region slots-two-levels -->
<CopilotChat>
  <template #message-view="{ messages, isRunning }">
    <CopilotChatMessageView :messages="messages" :is-running="isRunning">
      <template #assistant-message="assistantProps">
        <CopilotChatAssistantMessage v-bind="assistantProps">
          <template #toolbar-items>
            <CustomToolbarAction />
          </template>
        </CopilotChatAssistantMessage>
      </template>
    </CopilotChatMessageView>
  </template>
</CopilotChat>
<!-- #endregion -->
</template>
