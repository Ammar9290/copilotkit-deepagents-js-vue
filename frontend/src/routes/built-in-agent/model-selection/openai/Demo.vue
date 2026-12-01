<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import HarnessChat from "../../_harness/HarnessChat.vue";

// harness: the page prints no frontend code. `default` is the page's
// `model: "openai:gpt-6-luna"` snippet.
</script>

<template>
  <DemoFrame parent-path="/built-in-agent/model-selection/openai" subtitle="BuiltInAgent({ model: &quot;openai:gpt-6-luna&quot; }) · /api/pages/built-in-agent-model-selection-openai">
    <HarnessChat runtime-url="/api/pages/built-in-agent-model-selection-openai" />
  </DemoFrame>
</template>
