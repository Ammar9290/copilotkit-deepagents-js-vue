<!-- Markdown mode — "Turn it on", Vue tab, src/App.vue, verbatim except the runtime URL (harness: /api/copilotkit → this route's runtime). -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-markdown-mode" :generativeUI="{ ui: standardUI, transport: 'markdown' }">
    <slot />
  </CopilotKitProvider>
</template>
