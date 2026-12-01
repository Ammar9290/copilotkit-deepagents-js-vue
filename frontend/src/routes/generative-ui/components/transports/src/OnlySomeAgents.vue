<!--
  Transports — "Only some agents", Vue tab. Opening tag verbatim (runtime URL
  → this route's runtime). harness: the chat's `agent-id`, so the same provider
  can be driven as `shop` (listed) and as `other` (not listed).
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2"; // harness
import { standardUI } from "@copilotkit/vue/v2/generative-ui"; // harness

defineProps<{ agentId: string }>(); // harness
</script>

<template>
  <!-- #region agent-ids -->
  <CopilotKitProvider
    runtime-url="/api/pages/generative-ui-components-transports"
    :generativeUI="{ ui: standardUI, agentIds: ['shop'] }"
  >
  <!-- #endregion -->
    <div style="height: 100%"><CopilotChat :key="agentId" :agent-id="agentId" /></div>
  </CopilotKitProvider>
</template>
