<!--
  Prebuilt Components — "Starter suggestions": the page's useConfigureSuggestions
  call, verbatim. ADDED: the component wrapper and import (the page says to
  call it inside a child of CopilotKitProvider but prints only the call).
-->
<!-- #region starter-suggestions -->
<script setup lang="ts">
import { useConfigureSuggestions } from "@copilotkit/vue/v2"; // ADDED: import

useConfigureSuggestions({
  suggestions: [{ title: "Summarize", message: "Summarize this page" }],
});
</script>

<template />
<!-- #endregion -->
