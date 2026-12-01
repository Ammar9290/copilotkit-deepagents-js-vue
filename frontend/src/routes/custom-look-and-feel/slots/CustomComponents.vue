<!--
  Slots — "Custom Components".
  The page prints only the template fragment below (no <script>, no imports).
  harness: the <script setup> imports and the <template> wrapper are added.
-->
<script setup lang="ts">
// harness: imports the fragment needs
import { CopilotChat } from "@copilotkit/vue/v2";
// (CustomMessageView is never defined or imported on the page — left undefined.)
</script>

<template>
<!-- #region slots-custom-components -->
<CopilotChat>
  <template #message-view="{ messages, isRunning }">
    <CustomMessageView :messages="messages" :is-running="isRunning" />
  </template>
</CopilotChat>
<!-- #endregion -->
</template>
