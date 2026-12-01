<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./src/App.vue";
</script>

<template>
  <DemoFrame
    parent-path="/generative-ui/components/catalogs"
    subtitle="agent: default → genui_agent (Deep Agent) · ui: shopUI (acme/shop@1) · /api/pages/generative-ui-components-catalogs"
  >
    <App />
  </DemoFrame>
</template>
