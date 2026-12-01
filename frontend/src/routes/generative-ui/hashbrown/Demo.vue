<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./HarnessApp.vue";
</script>

<template>
  <DemoFrame parent-path="/generative-ui/hashbrown" subtitle="agent: default → hashbrown_agent · NO renderer: the page's renderer is React-only, so the UI envelope arrives as raw text">
    <App />
  </DemoFrame>
</template>
