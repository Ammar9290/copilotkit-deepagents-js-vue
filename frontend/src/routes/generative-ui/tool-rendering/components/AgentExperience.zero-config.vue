<!--
  "Default tool rendering (zero-config)" — the page's first
  src/components/AgentExperience.vue, verbatim. Not mounted by the demo (the
  per-tool version in AgentExperience.vue supersedes it); kept so it is
  type-checked.
-->
<!-- #region agent-experience-zero-config -->
<script setup lang="ts">
import { CopilotChat, useDefaultRenderTool } from "@copilotkit/vue/v2";

useDefaultRenderTool();
</script>

<template><CopilotChat /></template>
<!-- #endregion -->
