<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./HarnessApp.vue";
</script>

<template>
  <DemoFrame parent-path="/generative-ui/json-render" subtitle="agent: default → json_render_agent · NO renderer: the page's renderer is React-only, so the spec arrives as raw text">
    <App />
  </DemoFrame>
</template>
