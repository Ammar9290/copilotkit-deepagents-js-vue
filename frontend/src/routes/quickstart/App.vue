<!--
  Quickstart — https://docs.copilotkit.ai/vue/deepagents/quickstart
  The page's src/App.vue, verbatim except ONE deviation: the port. The page
  prints http://localhost:8200; this repo's runtime defaults to :8611 so it can
  run beside another CopilotKit Vue harness on 8200 — an absolute URL to a
  shared port would silently talk to whichever server bound first.
  server.ts listens there with `cors: true` exactly as the page sets it up.
-->
<!-- #region quickstart-app -->
<script setup lang="ts">
import { CopilotKitProvider, CopilotChat } from "@copilotkit/vue/v2"; // [!code highlight]
</script>

<template>
  <!-- [!code highlight:8] -->
  <!-- CHANGED: harness port (doc: 8200), QA-RULES §4 -->
  <CopilotKitProvider
    runtime-url="http://localhost:8611/api/copilotkit"
  >
    <div style="height: 100vh">
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
<!-- #endregion -->
