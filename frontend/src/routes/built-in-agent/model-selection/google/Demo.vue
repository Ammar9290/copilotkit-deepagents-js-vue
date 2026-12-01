<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import HarnessChat from "../../_harness/HarnessChat.vue";

// harness: the page prints no frontend code. `default` is the page's
// `model: "google:gemini-3.8-flash"` snippet.
</script>

<template>
  <DemoFrame parent-path="/built-in-agent/model-selection/google" subtitle="BuiltInAgent({ model: &quot;google:gemini-3.8-flash&quot; }) · /api/pages/built-in-agent-model-selection-google">
    <HarnessChat runtime-url="/api/pages/built-in-agent-model-selection-google" />
  </DemoFrame>
</template>
