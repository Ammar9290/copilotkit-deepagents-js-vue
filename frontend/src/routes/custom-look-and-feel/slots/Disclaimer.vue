<!--
  Slots — "Disclaimer slot".
  The page prints only the template fragment below (no <script>, no imports).
  harness: the <script setup> imports and the <template> wrapper are added.
-->
<script setup lang="ts">
// harness: imports the fragment needs
import { CopilotChat, CopilotChatInput } from "@copilotkit/vue/v2";
</script>

<template>
<!-- #region slots-disclaimer -->
<CopilotChat>
  <template #input="inputProps">
    <CopilotChatInput
      v-bind="inputProps"
      :mode="inputProps.inputMode"
      :tools-menu="inputProps.inputToolsMenu"
      :show-disclaimer="true"
    >
      <template #disclaimer>
        <p class="support-disclaimer">Responses may be inaccurate.</p>
      </template>
    </CopilotChatInput>
  </template>
</CopilotChat>
<!-- #endregion -->
</template>
