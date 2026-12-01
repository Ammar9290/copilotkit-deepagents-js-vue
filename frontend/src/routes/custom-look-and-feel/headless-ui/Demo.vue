<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./App.vue";
</script>

<template>
  <DemoFrame parent-path="/custom-look-and-feel/headless-ui" subtitle="agent: my-agent → sample_agent · /api/pages/custom-look-and-feel-headless-ui">
    <!-- The snippets carry no styling at all; this wrapper only gives them room and scroll. -->
    <div class="h-full overflow-auto p-6 text-sm">
      <App />
    </div>
  </DemoFrame>
</template>
