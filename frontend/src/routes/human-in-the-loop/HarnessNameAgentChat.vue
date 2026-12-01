<!--
  harness: the page prints a TypeScript Deep Agent that calls interrupt() from
  a middleware hook (backend/src/hitlName.ts, verbatim), but its frontend for
  that pattern is React only (app/page.tsx, useInterrupt from
  @copilotkit/react-core/v2). Nothing Vue is printed, so this is a plain
  <CopilotChat> on that agent with NO interrupt renderer — it shows what the
  page's backend does in a Vue app when the interrupt fires. Not a port.
-->
<!-- #region name-agent-chat -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/pages/human-in-the-loop">
    <CopilotChat agent-id="hitl-name" />
  </CopilotKitProvider>
</template>
<!-- #endregion -->
