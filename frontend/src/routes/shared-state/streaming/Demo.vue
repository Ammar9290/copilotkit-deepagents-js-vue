<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import RawStatePanel from "./RawStatePanel.vue";
import App from "./src/App.vue";
</script>

<template>
  <DemoFrame parent-path="/shared-state/streaming" subtitle="agent: writer → state_streaming_agent (Deep Agent)">
    <div class="flex h-full flex-col">
      <App>
        <RawStatePanel />
      </App>
    </div>
  </DemoFrame>
</template>
