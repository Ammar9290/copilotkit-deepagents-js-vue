<!--
  Adopt from A2UI — "Before and after", Vue tab, "After". Opening tag verbatim
  (runtime URL → this route's runtime); imports, closing tag and chat are harness.
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2"; // harness
// The page's "After" catalog (app-ui.after.ts), with the reader's Airport / Arrow and the `z` import ADDED
// (owner decision 2026-12-08: migration page, the reader's own renderers).
import { appUI } from "./app-ui.after"; // harness
</script>

<template>
  <!-- #region after -->
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-from-a2ui" :generativeUI="{ ui: appUI }">
  <!-- #endregion -->
    <div style="height: 100%"><CopilotChat /></div>
  </CopilotKitProvider>
</template>
