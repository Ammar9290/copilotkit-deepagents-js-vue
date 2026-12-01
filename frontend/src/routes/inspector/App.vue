<!--
  Inspector — https://docs.copilotkit.ai/vue/deepagents/inspector
  harness: the whole file. The page prints no Vue code — only a React
  <CopilotKit enableInspector={false}> block, a browser-console snippet, and a
  prose line saying Vue uses `:enable-inspector="false"`. This is the smallest
  Vue app that shows the Inspector: a provider and a chat, Inspector left at
  its default (on in development), plus a second provider with the prose's
  `:enable-inspector="false"` to show the switch.
-->
<!-- #region inspector-app -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";

defineProps<{ disabled?: boolean }>();
</script>

<template>
  <CopilotKitProvider v-if="!disabled" runtime-url="/api/pages/inspector">
    <CopilotChat />
  </CopilotKitProvider>
  <!-- The page's only Vue mention, in prose: "Vue uses the template prop :enable-inspector="false"" -->
  <CopilotKitProvider v-else runtime-url="/api/pages/inspector" :enable-inspector="false">
    <CopilotChat />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
