<!--
  Slots — "Nested Slots: Three levels deep".
  The page prints only the template fragment below (no <script>, no imports).
  harness: the <script setup> imports and the <template> wrapper are added.
-->
<script setup lang="ts">
// harness: imports the fragment needs
import { CopilotChatAssistantMessage } from "@copilotkit/vue/v2";
// (`assistantProps` comes from an enclosing #assistant-message slot the page does not show here — left undefined.)
</script>

<template>
<!-- #region slots-three-levels -->
<CopilotChatAssistantMessage v-bind="assistantProps">
  <template #copy-button="{ onCopy }">
    <button type="button" @click="onCopy">Copy response</button>
  </template>
</CopilotChatAssistantMessage>
<!-- #endregion -->
</template>
