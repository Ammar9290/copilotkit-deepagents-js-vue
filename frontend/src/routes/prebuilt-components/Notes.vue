<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "\"Starter suggestions\" names useConfigureSuggestions but prints no code — and the obvious call shows nothing on the welcome screen",
    tone: "warn",
    body: [
      "The section is two sentences: call `useConfigureSuggestions` in a child of `CopilotKitProvider`. No config object, no component, and none of the App.vue files has a child component to put it in. The harness wrote `StarterSuggestions.vue` from the installed type (static `suggestions` + `available: \"always\"`) and placed it in each provider (marked).",
      "Observed (`@copilotkit/vue` 1.87.0): the two pills do **not** appear on the empty chat; they appear only under the first reply. With the default `consumerAgentId` (\"*\") the composable reloads suggestions for the agents registered *at mount*, which is none until `/info` returns. A starter suggestion that shows up after the first message is not a starter.",
    ],
  },
  {
    title: "Every snippet addresses `agent-id=\"my-agent\"` with no runtime that defines it",
    body: "None of the four pages prints a runtime. `my-agent` (and `default`, for the feedback snippet) are registered here → `sample_agent`. `runtime-url=\"/api/copilotkit\"` → `/api/pages/prebuilt-components` (marked).",
  },
  {
    title: "Chat controls: `ChatWithFeedback.vue` throws on the first thumbs-up",
    tone: "warn",
    body: "`analytics` is never imported or declared (vue-tsc TS2304). Clicking 👍 in the demo: `ReferenceError: analytics is not defined`. Note the 👍/👎 buttons only exist because listeners are bound — the plain CopilotChat tab shows Copy only.",
  },
  {
    title: "Chat controls: the toggle-button snippet is titled App.vue but has no provider, and opens by default",
    body: "It is a bare `<CopilotPopup>` — no `CopilotKitProvider`, no stylesheet — so it cannot be an app root as titled. Wrapped in a harness provider. Without `:default-open` the popup starts **open** (the button reads \"Close chat\" on load); the page implies the launcher is the starting state. The `#toggle-button` slot itself works: \"Ask the assistant\" / \"Close chat\" toggles it.",
  },
  {
    title: "Sub-page links double the `/vue` segment",
    body: "`/vue/deepagents/vue/prebuilt-components/chat|sidebar|popup|chat-controls` and `/vue/deepagents/vue/custom-look-and-feel/css|slots|headless-ui` all 404. The real pages are one `/vue` shorter.",
  },
  {
    title: "CopilotChat with no sized container",
    body: "The drop-in App.vue puts `<CopilotChat>` straight in the provider with no height. In this frame it fills the space because DemoFrame gives it a sized parent; on a bare page the reader must size it themselves (the chat sub-page says to, the root page does not).",
  },
  {
    title: "Vue warning from the library on Sidebar and Popup",
    body: "Both log `[Vue warn]: Extraneous non-props attributes (attachments) were passed to component … CopilotSidebarWelcomeScreen / CopilotPopupWelcomeScreen` on mount — from inside the package, not the snippets.",
  },
];

const sources: SourceRef[] = [
  { title: "App.vue — Drop-in chat (root + CopilotChat pages)", file: "frontend/src/routes/prebuilt-components/App.vue", region: "prebuilt-chat-app" },
  { title: "App.vue — CopilotSidebar page (here SidebarApp.vue)", file: "frontend/src/routes/prebuilt-components/SidebarApp.vue", region: "prebuilt-sidebar-app" },
  { title: "App.vue — CopilotPopup page (here PopupApp.vue)", file: "frontend/src/routes/prebuilt-components/PopupApp.vue", region: "prebuilt-popup-app" },
  { title: "StarterSuggestions.vue — the printed call (wrapper: harness)", file: "frontend/src/routes/prebuilt-components/StarterSuggestions.vue", region: "starter-suggestions" },
  { title: "App.vue — Chat controls, toggle-button slot (here PopupToggle.vue)", file: "frontend/src/routes/prebuilt-components/PopupToggle.vue", region: "chat-controls-toggle" },
  { title: "ChatWithFeedback.vue — Chat controls", file: "frontend/src/routes/prebuilt-components/ChatWithFeedback.vue", region: "chat-controls-feedback" },
  { title: "Runtime — my-agent + default → sample_agent (harness)", file: "frontend/server/runtimes/prebuilt-components.ts", region: "prebuilt-components-runtime" },
  { title: "Doc snapshot — prebuilt-components.md", file: "doc-snapshot/pages/prebuilt-components.md" },
  { title: "Doc snapshot — prebuilt-components_chat-controls.md", file: "doc-snapshot/pages/prebuilt-components_chat-controls.md" },
];
</script>

<template>
  <RouteNotes
    path="/prebuilt-components"
    :what="[
      'The three drop-in chat surfaces — inline `CopilotChat`, docked `CopilotSidebar`, floating `CopilotPopup` — each from its sub-page’s App.vue, plus starter suggestions via `useConfigureSuggestions` and the Chat controls page (custom launcher, feedback events).',
      'One tab per surface; each tab mounts its own provider. `?tab=chat|sidebar|popup|controls` opens a tab directly.',
    ]"
    :try-it="{
      prompts: ['What’s the weather in Paris?', 'Briefly, what can you help me with?'],
      expect: 'A streamed answer from sample_agent (its get_weather tool says “sunny”). Sidebar/Popup: open with the launcher first. Suggestion pills under the reply.',
      fail: 'No suggestion pills on the empty chat (finding 1). Clicking 👍 in Chat controls throws (finding 3).',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
