<script setup lang="ts">
import CodeFigure from "./CodeFigure.vue";

/** An inline snippet — e.g. the doc's code quoted for comparison. */
defineProps<{ code: string; filename?: string; language?: string }>();
</script>

<template>
  <CodeFigure :code="code" :caption="filename" :language="language" scroll="inline" />
</template>
