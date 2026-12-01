<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import App from "./App.vue";
</script>

<template>
  <DemoFrame parent-path="/quickstart" subtitle="agent: default (BuiltInAgent) · runtime :8611/api/copilotkit">
    <!-- The page's App.vue sets `height: 100vh` on its wrapper; the frame
         clips it to the space under the bar. -->
    <App />
  </DemoFrame>
</template>
