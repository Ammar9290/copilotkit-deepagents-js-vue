<!--
  harness: the whole file. Prebuilt Components' "Starter suggestions" section
  says to call useConfigureSuggestions inside a child of CopilotKitProvider but
  prints no call, no config shape, and no component. Written from the installed
  type (dist/v2/hooks/use-configure-suggestions.d.ts, @copilotkit/vue 1.87.0):
  a StaticSuggestionsConfig with `suggestions` + `available`.
-->
<!-- #region starter-suggestions -->
<script setup lang="ts">
import { useConfigureSuggestions } from "@copilotkit/vue/v2";

useConfigureSuggestions({
  suggestions: [
    { title: "What's the weather in Paris?", message: "What's the weather in Paris?" },
    { title: "What can you do?", message: "Briefly, what can you help me with?" },
  ],
  available: "always",
});
</script>

<template />
<!-- #endregion -->
