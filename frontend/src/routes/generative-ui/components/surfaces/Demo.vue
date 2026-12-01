<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./src/App.vue";
</script>

<template>
  <DemoFrame
    parent-path="/generative-ui/components/surfaces"
    subtitle="agent: default → genui_agent (Deep Agent) · targets: featured, recommendations-…, sidebar-notes, chat"
  >
    <App />
  </DemoFrame>
</template>
