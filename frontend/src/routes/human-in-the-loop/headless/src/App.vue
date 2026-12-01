<!--
  Headless Interrupts — the page's src/App.vue ("Provider setup"), verbatim except runtime-url.
  harness: runtime-url points at this page's runtime (/api/pages/...), which
  registers `interrupt-headless`. The page prints `/api/copilotkit`, which in
  this repo is the Quickstart's BuiltInAgent and has no `interrupt-headless`.
  The default slot hosts a harness panel passed in by Demo.vue.
-->
<!-- #region app -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import HeadlessInterruptPanel from "./components/HeadlessInterruptPanel.vue";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/human-in-the-loop-headless"><!-- harness: runtime-url -->
    <HeadlessInterruptPanel />
    <slot /><!-- harness -->
  </CopilotKitProvider>
</template>
<!-- #endregion -->
