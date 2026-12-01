<!--
  harness: the HITL Overview prints no App.vue. It only says to mount the
  registration component beneath CopilotKitProvider; this is that, with a chat.
-->
<!-- #region app -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingApproval from "./components/MeetingApproval.vue";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/human-in-the-loop">
    <MeetingApproval />
    <CopilotChat />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
