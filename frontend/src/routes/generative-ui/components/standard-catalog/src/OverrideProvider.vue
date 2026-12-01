<!-- harness: a provider for app-ui.ts (the page shows none for it); same shape as StandardProvider.vue. -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { appUI } from "./app-ui";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-standard-catalog" :generativeUI="{ ui: appUI }">
    <slot />
  </CopilotKitProvider>
</template>
