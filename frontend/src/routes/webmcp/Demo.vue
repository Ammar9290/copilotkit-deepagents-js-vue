<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./App.vue";
// ADDED: load the page's no-agent core registration too (a no-op without document.modelContext).
import "./webmcp";
</script>

<template>
  <DemoFrame parent-path="/webmcp" subtitle="agent: default → frontend_tools_agent · tool: searchOrders (browser, webmcp)">
    <div class="demo-stack h-full overflow-auto p-3">
      <App />
    </div>
  </DemoFrame>
</template>
