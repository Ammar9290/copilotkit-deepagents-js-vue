<!--
  State Rendering — the page's src/App.vue, verbatim except runtime-url.
  harness: runtime-url points at this page's runtime (/api/pages/...), whose
  `researcher` agent is the page's TypeScript Deep Agent. The page prints
  `/api/copilotkit`, which in this repo is the Quickstart's BuiltInAgent and
  has no `researcher`.
  The default slot also hosts a harness panel (RawStatePanel) passed in by
  Demo.vue, so the video shows what state the agent actually streams.
-->
<!-- #region app -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import ResearchProgress from "./components/ResearchProgress.vue";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-state-rendering">
    <ResearchProgress />
    <slot />
    <CopilotChat agent-id="researcher" />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
