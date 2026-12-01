<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./App.vue";
</script>

<template>
  <DemoFrame parent-path="/frontend-tools" subtitle="agent: default → frontend_tools_agent · tool: filter_incidents (browser)">
    <!-- harness: the page's markup has no layout; this wrapper only gives the chat a height. -->
    <div class="demo-stack h-full overflow-auto p-3">
      <App />
    </div>
  </DemoFrame>
</template>
