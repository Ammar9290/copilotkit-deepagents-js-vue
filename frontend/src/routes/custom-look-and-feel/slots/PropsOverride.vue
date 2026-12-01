<!--
  Slots — "Props Override".
  The page prints only the template fragment below (no <script>, no imports).
  harness: the <script setup> imports and the <template> wrapper are added.
-->
<script setup lang="ts">
// harness: imports the fragment needs
import { CopilotChat, CopilotChatMessageView } from "@copilotkit/vue/v2";
</script>

<template>
<!-- #region slots-props-override -->
<CopilotChat>
  <template #message-view="slotProps">
    <CopilotChatMessageView
      v-bind="slotProps"
      class="my-custom-messages"
      data-testid="message-view"
    />
  </template>
</CopilotChat>
<!-- #endregion -->
</template>
