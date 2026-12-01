<!--
  State Streaming — the page's src/App.vue, verbatim except runtime-url.
  harness: runtime-url points at this page's runtime (/api/pages/...), whose
  `writer` agent is the page's TypeScript Deep Agent. The page prints
  `/api/copilotkit`, which in this repo is the Quickstart's BuiltInAgent and
  has no `writer`.
  harness: the default slot hosts RawStatePanel (passed in by Demo.vue) so the
  video shows what state the agent actually streams.
-->
<!-- #region app -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import StreamingDocument from "./components/StreamingDocument.vue";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/shared-state-streaming">
    <StreamingDocument />
    <slot />
    <CopilotChat agent-id="writer" />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
