<!--
  Runtime HTTP endpoints — the page's only Vue code ("Single-route mode"),
  verbatim. It is a bare template fragment: no <script>, no import of
  CopilotKitProvider, and `YourApp` is undefined. Not mounted by the demo.
-->
<!-- #region single-route-vue -->
<template>
<CopilotKitProvider runtime-url="/api/copilotkit">
  <YourApp />
</CopilotKitProvider>
</template>
<!-- #endregion -->
