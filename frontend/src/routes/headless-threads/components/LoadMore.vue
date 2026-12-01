<!--
  Headless Threads — "Add pagination for large thread lists", verbatim.
  The page prints it untitled and without the `useThreads` import; the
  component has no file name or mount point on the page. Name and mount are
  harness; the missing import is left missing.
-->
<!-- #region thread-load-more -->
<script setup lang="ts">
const {
  threads,
  hasMoreThreads,
  isFetchingMoreThreads,
  fetchMoreThreads,
} = useThreads({ agentId: "my-agent", limit: 20 });
</script>

<template>
  <button
    v-if="hasMoreThreads"
    :disabled="isFetchingMoreThreads"
    @click="fetchMoreThreads"
  >
    {{ isFetchingMoreThreads ? "Loading…" : "Load more" }}
  </button>
</template>
<!-- #endregion -->
