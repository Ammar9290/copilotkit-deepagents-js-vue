<!-- Theming — first Vue block, verbatim except the runtime URL (harness: /api/copilotkit → this route's runtime). No file name on the page. -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI, type GenerativeUITheme } from "@copilotkit/vue/v2/generative-ui";

const theme: GenerativeUITheme = {
  "--a2ui-color-accent": "#d97706",
  "--a2ui-font-family": "Inter, sans-serif",
  "--a2ui-radius-md": "10px",
};
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-theming" :generativeUI="{ ui: standardUI, theme }">
    <slot />
  </CopilotKitProvider>
</template>
