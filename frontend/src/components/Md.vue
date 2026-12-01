<script setup lang="ts">
import { computed } from "vue";

/**
 * Tiny inline formatter for notes text: escapes HTML, then turns `code` into
 * <code>, **bold** into <strong>, and [label](url) into a link. Enough for
 * findings and summaries without pulling in a markdown library.
 */
const props = defineProps<{ text: string; tag?: string }>();

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const html = computed(() =>
  esc(props.text)
    .replace(/`([^`]+)`/g, '<code class="rounded bg-black/5 px-1 py-0.5 text-[0.85em] dark:bg-white/10">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(
      /\[([^\]]+)\]\(([^)\s]+)\)/g,
      '<a href="$2" class="underline underline-offset-4" target="_blank" rel="noreferrer">$1</a>',
    ),
);
</script>

<template>
  <component :is="tag ?? 'p'" v-html="html" />
</template>
