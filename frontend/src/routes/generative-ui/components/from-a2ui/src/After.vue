<!--
  Adopt from A2UI — "Before and after", Vue tab, "After". Opening tag verbatim
  (runtime URL → this route's runtime); imports, closing tag and chat are harness.
-->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2"; // harness
// CHANGED (2026-12-08): the demo runs the page's "After" catalog as printed (app-ui.after.ts), so its undefined
// z / Airport / Arrow show (QA-RULES §1). ./app-ui.ts (the same + 3 imports) stays as evidence only.
import { appUI } from "./app-ui.after"; // harness
</script>

<template>
  <!-- #region after -->
  <CopilotKitProvider runtime-url="/api/pages/generative-ui-components-from-a2ui" :generativeUI="{ ui: appUI }">
  <!-- #endregion -->
    <div style="height: 100%"><CopilotChat /></div>
  </CopilotKitProvider>
</template>
