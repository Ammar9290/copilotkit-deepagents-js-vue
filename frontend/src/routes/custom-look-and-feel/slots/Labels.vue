<!--
  Slots — "Labels".
  The page prints only the template fragment below (no <script>, no imports).
  harness: the <script setup> imports and the <template> wrapper are added.
-->
<script setup lang="ts">
// harness: imports the fragment needs
import { CopilotChat } from "@copilotkit/vue/v2";
</script>

<template>
<!-- #region slots-labels -->
<CopilotChat
  :labels="{
    chatInputPlaceholder: 'Ask your agent anything…',
    welcomeMessageText: 'How can I help you today?',
    chatDisclaimerText: 'AI responses may be inaccurate.',
  }"
/>
<!-- #endregion -->
</template>
