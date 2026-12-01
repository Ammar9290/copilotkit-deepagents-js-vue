<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";

import HarnessChat from "../../built-in-agent/_harness/HarnessChat.vue";
import SnippetStatus from "../../built-in-agent/_harness/SnippetStatus.vue";

// harness: the page's frontend is "the same as the Quickstart"; its
// forwardedProps frontend snippet is missing from the Vue page. One agent per
// snippet; the three Quick Start files cannot load (see the strip).
const runtimeUrl = "/api/pages/backend-custom-agent";
</script>

<template>
  <DemoFrame parent-path="/backend/custom-agent" subtitle="BuiltInAgent factory mode · /api/pages/backend-custom-agent">
    <HarnessChat
      :runtime-url="runtimeUrl"
      :agents="[
        { id: 'default', label: 'default — With Tools (AI SDK)' },
        { id: 'tools-custom', label: 'With Tools (Custom)' },
        { id: 'tools-tanstack', label: 'With Tools (TanStack)' },
        { id: 'context-aisdk', label: 'Context/State (AI SDK)' },
        { id: 'context-tanstack', label: 'Context/State (TanStack)' },
        { id: 'props-aisdk', label: 'forwardedProps (AI SDK)' },
        { id: 'props-tanstack', label: 'forwardedProps (TanStack)' },
        { id: 'reasoning-aisdk', label: 'Reasoning (AI SDK)' },
        { id: 'reasoning-tanstack', label: 'Reasoning (TanStack)' },
      ]"
    >
      <SnippetStatus :url="`${runtimeUrl}/_harness/status`" />
    </HarnessChat>
  </DemoFrame>
</template>
