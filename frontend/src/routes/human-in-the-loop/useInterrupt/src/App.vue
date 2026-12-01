<!--
  useInterrupt — the page's src/App.vue ("Provider setup"), verbatim except
  the lines marked `harness`:
  - runtime-url points at this page's runtime (/api/pages/...), whose
    `gen-ui-interrupt` agent is the page's TypeScript Deep Agent. The page
    prints `/api/copilotkit`, which in this repo is the Quickstart's
    BuiltInAgent and has no `gen-ui-interrupt`.
  - a default <slot /> (hosts the harness run-state panel from Demo.vue) and
    a layout div so the chat fills the remaining height.
-->
<!-- #region app -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingChat from "./components/MeetingChat.vue";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/human-in-the-loop-useinterrupt"><!-- harness: runtime-url -->
    <slot /><!-- harness -->
    <div class="min-h-0 flex-1"><!-- harness: layout -->
    <MeetingChat />
    </div><!-- harness: layout -->
  </CopilotKitProvider>
</template>
<!-- #endregion -->
