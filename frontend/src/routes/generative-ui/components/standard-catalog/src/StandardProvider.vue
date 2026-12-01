<!-- Standard catalog — "Use it as it is", Vue tab, verbatim except the runtime URL (harness: /api/copilotkit → this route's runtime). No file name on the page. -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-standard-catalog" :generativeUI="{ ui: standardUI }">
    <slot />
  </CopilotKitProvider>
</template>
