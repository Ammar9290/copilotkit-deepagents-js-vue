<script setup lang="ts">
// ADDED (harness, 2026-12-08): Components and surfaces (React docs page, Vue tab) runs as its own small
// Vite app, genui-components/ (Vite :5211, the doc's server.ts :8613), so the page's own src/main.ts and
// plugins run as written without touching the shared entry. This route only sends the browser there.
if (typeof window !== "undefined") window.location.replace("http://localhost:5211/");
</script>

<template>
  <p style="padding: 1rem">This demo runs in <code>frontend/genui-components/</code> (:5211).</p>
</template>
