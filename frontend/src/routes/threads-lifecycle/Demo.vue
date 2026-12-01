<script setup lang="ts">
import DemoFrame from "@/components/DemoFrame.vue";
import { CopilotChat, CopilotChatConfigurationProvider, CopilotKitProvider } from "@copilotkit/vue/v2";

import RestoreHistory from "./components/RestoreHistory.vue";
import ThreadControls from "./components/ThreadControls.vue";

/**
 * harness: the page prints ThreadControls and RestoreHistory but no app that
 * renders them. This wraps them in a provider + configuration provider beside
 * a CopilotChat. `existingId` is a fixed UUID so the same conversation can be
 * reopened (and replayed by the runtime's InMemoryAgentRunner) across reloads,
 * until the runtime process restarts.
 */
const EXISTING_ID = "6f1c2a4e-5b7d-4c3e-9a10-1e2d3c4b5a60";
</script>

<template>
  <DemoFrame parent-path="/threads-lifecycle" subtitle="agent: my-agent → sample_agent · InMemoryAgentRunner + static identifyUser · no Intelligence">
    <CopilotKitProvider runtime-url="/api/pages/threads-lifecycle">
      <CopilotChatConfigurationProvider agent-id="my-agent">
        <div class="flex h-full flex-col">
          <div class="harness-tl flex shrink-0 items-center gap-2 border-b border-slate-200 px-4 py-2 text-sm dark:border-slate-800">
            <ThreadControls :existing-id="EXISTING_ID" />
            <span class="text-xs text-slate-500">existingId = {{ EXISTING_ID }}</span>
            <!-- RestoreHistory renders nothing; it throws `myApi is not defined` (console) -->
            <RestoreHistory :thread-id="EXISTING_ID" />
          </div>
          <div class="min-h-0 flex-1">
            <CopilotChat />
          </div>
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  </DemoFrame>
</template>

<style scoped>
.harness-tl :deep(button) {
  border: 1px solid #94a3b8;
  border-radius: 0.375rem;
  padding: 0.25rem 0.75rem;
}
</style>
