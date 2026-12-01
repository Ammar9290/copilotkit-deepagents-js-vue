<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Inside the recommended CopilotChatConfigurationProvider, the conversation vanishes when the run ends",
    tone: "warn",
    body: [
      "The page says to render `HeadlessChat` below `CopilotKitProvider` **and** `<CopilotChatConfigurationProvider agent-id=\"my-agent\">`. Done exactly that way (`@copilotkit/vue` 1.87.0): the user message and \"Thinking…\" appear and the reply streams in, then as soon as the run finishes both `HeadlessChat` and `RenderedMessages` go empty. The request and response are fine (`POST /agent/my-agent/run` → RUN_FINISHED).",
      "Control experiment (not shipped): the same two components with the configuration provider replaced by a plain `<div>` keep the whole conversation. So the wrapper the page recommends for consistent renderer resolution is what wipes the view.",
    ],
  },
  {
    title: "The minimal example prints tool results as plain text",
    body: "`{{ message.content }}` for every role means `get_weather`'s tool message (\"The weather in Tokyo is sunny.\") shows up as a second assistant-looking line. The page does warn that only text is handled; this is what that looks like with a Deep Agent that calls tools.",
  },
  {
    title: "No runtime, no `my-agent`, and the wrapper is a fragment",
    body: "Both files call `useAgent({ agentId: \"my-agent\" })`; the page registers no agent and prints no server. The provider wrapper is a bare template fragment with no imports and `runtime-url=\"/api/copilotkit\"`. Harness: `my-agent` → `sample_agent`, imports and runtime-url added in `App.vue`.",
  },
  {
    title: "`RenderedMessages.vue` has no composer and no stated mount point",
    body: "The complete example renders a message list only; the page never says how it gets input. The demo puts it under `HeadlessChat` on the same agent (harness), which is how it receives messages.",
  },
  {
    title: "\"Next steps\" links double the `/vue` segment",
    body: "`/vue/deepagents/vue/custom-look-and-feel/slots` and `/vue/deepagents/vue/custom-look-and-feel/css` 404.",
  },
];

const sources: SourceRef[] = [
  { title: "HeadlessChat.vue — the page's code", file: "frontend/src/routes/custom-look-and-feel/headless-ui/HeadlessChat.vue", region: "headless-chat" },
  { title: "RenderedMessages.vue — the page's code", file: "frontend/src/routes/custom-look-and-feel/headless-ui/RenderedMessages.vue", region: "headless-rendered-messages" },
  { title: "Provider wrapper — the page's fragment (+ harness lines)", file: "frontend/src/routes/custom-look-and-feel/headless-ui/App.vue" },
  { title: "Runtime — my-agent + default → sample_agent (harness)", file: "frontend/server/runtimes/custom-look-and-feel-headless-ui.ts", region: "headless-ui-runtime" },
  { title: "Doc snapshot — custom-look-and-feel_headless-ui.md", file: "doc-snapshot/pages/custom-look-and-feel_headless-ui.md" },
];
</script>

<template>
  <RouteNotes
    path="/custom-look-and-feel/headless-ui"
    :what="[
      'A chat with none of the prebuilt shells: `useAgent` for the reactive conversation, `useCopilotKit().copilotkit.value.runAgent` to send, and your own markup. The page’s second file shows the middle ground — your layout around the public `CopilotChatMessageView` so tool and activity renderers still work.',
      'Both components are mounted together on one agent (`my-agent`), inside the provider pair the page prescribes.',
    ]"
    :try-it="{
      prompts: ['What’s the weather in Tokyo?'],
      expect: 'Per the page: the question and the reply stay listed in HeadlessChat, and RenderedMessages shows them as styled bubbles.',
      fail: 'What actually happens: both lists show the turn while it runs and go blank when it finishes (finding 1).',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
