<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./HarnessApp.vue";
</script>

<template>
  <DemoFrame parent-path="/generative-ui/a2ui/fixed-schema" subtitle="agent: default → a2ui_fixed_agent · a2ui.injectA2UITool false · harness Vue mount (page prints none)">
    <App />
  </DemoFrame>
</template>
