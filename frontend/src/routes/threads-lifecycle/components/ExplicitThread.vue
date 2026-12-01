<!--
  Thread & History Lifecycle — the two one-line fragments, verbatim:
  "Explicit threadId (recommended when you own persistence)" and the
  "Server-side replay" line. `myThreadId` / `existingThreadId` are never
  defined on the page. harness: the <script setup> import and <template>
  wrapper. Not mounted (type-checked only).
-->
<script setup lang="ts">
// harness: import the fragments need
import { CopilotChat } from "@copilotkit/vue/v2";
</script>

<template>
  <div>
<!-- #region explicit-thread -->
<CopilotChat agent-id="my-agent" :thread-id="myThreadId" />
<!-- #endregion -->
<!-- #region server-replay -->
<CopilotChat agent-id="my-agent" :thread-id="existingThreadId" />
<!-- #endregion -->
  </div>
</template>
