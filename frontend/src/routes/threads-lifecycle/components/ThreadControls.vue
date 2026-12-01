<!--
  Thread & History Lifecycle — https://docs.copilotkit.ai/vue/deepagents/threads-lifecycle
  "Switching threads and starting new ones", src/components/ThreadControls.vue, verbatim.
-->
<!-- #region thread-controls -->
<script setup lang="ts">
import { useCopilotChatConfiguration } from "@copilotkit/vue/v2";

const { existingId } = defineProps<{ existingId: string }>();
const config = useCopilotChatConfiguration();
</script>

<template>
  <button
    @click="config?.setActiveThreadId(existingId, { explicit: true })"
  >
    Open conversation
  </button>
  <button @click="config?.startNewThread()">New chat</button>
</template>
<!-- #endregion -->
