<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "The drawer never leaves \"Loading threads…\"",
    tone: "warn",
    body: [
      "Against a runtime that does list threads (`identifyUser` + `InMemoryAgentRunner`, `GET /threads?agentId=support` → 200 with rows), the drawer issues that request and still shows **Loading threads…** indefinitely — on first load, after a run, and after a reload with a thread on the server. It shows neither rows nor the locked view the page's License section describes.",
      "Without Intelligence this is expected to be unsupported, but the page never says what an unlicensed or non-Intelligence setup looks like beyond \"a locked view\", and that is not what appears. `public-license-key=\"ck_pub_...\"` is printed as a literal placeholder and kept as such.",
    ],
  },
  {
    title: "The chat inside the drawer layout loses its conversation when the run ends",
    tone: "warn",
    body: "Sending \"What's the weather in Rome?\" in the page's App.vue: the reply streams in (screenshot mid-run), then the chat returns to its welcome screen. Same symptom as the Headless UI route inside `CopilotChatConfigurationProvider`.",
  },
  {
    title: "No runtime, no `support` agent, no Intelligence setup on the page",
    body: "The page sends you to sign up for Intelligence but prints no server code. The harness runtime registers `support` → `sample_agent` with a static `identifyUser` and `InMemoryAgentRunner` (local thread listing only; rename/archive/delete answer 422 without Intelligence).",
  },
  {
    title: "ControlledChat.vue has no layout",
    body: "Unlike App.vue it has no flex wrapper, so the full-height drawer pushes the New conversation button and the chat below the viewport. Rendered inside a provider as the page says; nothing else changed.",
  },
  {
    title: "Links double `/vue` and the reference links leave the framework",
    body: "`/vue/deepagents/vue/headless-threads`, `/vue/deepagents/vue/threads-lifecycle#…`, `/vue/deepagents/vue/AG-UI-Streams` 404. `<SignupLink>` / `<OpsPlatformCTA>` are unrendered MDX components in the markdown.",
  },
];

const sources: SourceRef[] = [
  { title: "src/App.vue — the page's code", file: "frontend/src/routes/prebuilt-components/copilot-threads-drawer/App.vue", region: "drawer-app" },
  { title: "src/components/NewConversationButton.vue — the page's code", file: "frontend/src/routes/prebuilt-components/copilot-threads-drawer/components/NewConversationButton.vue", region: "drawer-new-button" },
  { title: "src/App.vue with a toolbar button (here AppWithToolbar.vue)", file: "frontend/src/routes/prebuilt-components/copilot-threads-drawer/AppWithToolbar.vue", region: "drawer-app-toolbar" },
  { title: "src/components/ControlledChat.vue — the page's code", file: "frontend/src/routes/prebuilt-components/copilot-threads-drawer/components/ControlledChat.vue", region: "drawer-controlled" },
  { title: "Runtime — support → sample_agent, identifyUser + InMemoryAgentRunner (harness)", file: "frontend/server/runtimes/prebuilt-components-copilot-threads-drawer.ts", region: "prebuilt-components-copilot-threads-drawer-runtime" },
  { title: "Doc snapshot — prebuilt-components_copilot-threads-drawer.md", file: "doc-snapshot/pages/prebuilt-components_copilot-threads-drawer.md" },
];
</script>

<template>
  <RouteNotes
    path="/prebuilt-components/copilot-threads-drawer"
    :what="[
      '`<CopilotThreadsDrawer>` next to `<CopilotChat>` under one `CopilotChatConfigurationProvider`: a ready-made thread list (switch, new, archive, delete) that drives the chat through the shared configuration. It needs CopilotKit Intelligence.',
      'This harness has no Intelligence key, so the runtime runs in local-threads mode. Tabs: the page’s App.vue, the toolbar-button variant, and ControlledChat.vue.',
    ]"
    :try-it="{
      prompts: ['What’s the weather in Rome?'],
      expect: 'Per the page: the reply stays in the chat and a row for the conversation appears in the drawer after the first run.',
      fail: 'What happens: the drawer stays on “Loading threads…” and the chat resets to the welcome screen when the run ends.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
