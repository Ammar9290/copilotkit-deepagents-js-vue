<script setup lang="ts">
import { CopilotChat } from "@copilotkit/vue/v2";

import DemoFrame from "@/components/DemoFrame.vue";

import App from "./src/App.vue";
</script>

<template>
  <DemoFrame
    parent-path="/generative-ui/components/markdown-mode"
    subtitle="agent: default → markdown_mode_agent (Deep Agent) · standardUI · transport: 'markdown'"
  >
    <!-- harness: the page's App.vue renders <slot /> and prints no chat; the chat goes in the slot. -->
    <App>
      <div style="height: 100%"><CopilotChat /></div>
    </App>
  </DemoFrame>
</template>
