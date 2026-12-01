<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./HarnessApp.vue";
</script>

<template>
  <DemoFrame parent-path="/generative-ui/a2ui/dynamic-schema" subtitle="agent: default → a2ui_dynamic_agent · a2ui.injectA2UITool true · harness Vue mount (page prints React only)">
    <App />
  </DemoFrame>
</template>
