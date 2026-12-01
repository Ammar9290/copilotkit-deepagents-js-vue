<!--
  "Per-tool renderers" — the page's second src/components/AgentExperience.vue,
  verbatim. The page prints three files under this one name (zero-config,
  custom catch-all, per-tool); this is the last, most complete one. The other
  two are in AgentExperience.zero-config.vue and shown on the notes page.
-->
<!-- #region agent-experience -->
<script setup lang="ts">
import { z } from "zod";
import { CopilotChat, useDefaultRenderTool, useRenderTool } from "@copilotkit/vue/v2";
import WeatherToolCard from "./WeatherToolCard.vue";

useRenderTool({
  name: "get_weather",
  parameters: z.object({ city: z.string() }),
  render: WeatherToolCard,
});

useDefaultRenderTool(); // wildcard fallback for every other tool
</script>

<template><CopilotChat /></template>
<!-- #endregion -->
