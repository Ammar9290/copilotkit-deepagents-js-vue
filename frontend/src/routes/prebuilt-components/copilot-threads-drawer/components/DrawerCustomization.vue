<!--
  Copilot Threads Drawer — the page's customization fragments, verbatim
  (hide-the-new-thread-button CSS, header slot, row slot). ADDED: the
  <script setup> import and the wrapper; not mounted by the demo, kept so the
  fragments are type-checked.
-->
<script setup lang="ts">
import { CopilotThreadsDrawer } from "@copilotkit/vue/v2"; // ADDED: import
</script>

<template>
  <!-- #region drawer-header-slot -->
  <CopilotThreadsDrawer>
    <span slot="header">My conversations</span>
  </CopilotThreadsDrawer>
  <!-- #endregion -->
  <!-- #region drawer-row-slot -->
  <CopilotThreadsDrawer>
    <template #row="{ thread }">
      <strong>{{ thread.name ?? "New conversation" }}</strong>
    </template>
  </CopilotThreadsDrawer>
  <!-- #endregion -->
</template>

<style>
/* #region drawer-hide-new-thread */
copilotkit-threads-drawer::part(new-thread-button),
copilotkit-threads-drawer::part(launcher-new-thread) {
  display: none;
}
/* #endregion */
</style>
