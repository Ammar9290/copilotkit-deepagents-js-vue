<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Disclaimer slot: the custom disclaimer never renders, and the Send button stays disabled",
    tone: "warn",
    body: [
      "`<template #input=\"inputProps\"><CopilotChatInput v-bind=\"inputProps\">` with a `#disclaimer` slot, as printed. Result (`@copilotkit/vue` 1.87.0): \"Responses may be inaccurate.\" appears nowhere — and the default disclaimer is gone too. The leaf's `showDisclaimer` prop is not in the input slot's props, so the slot is never shown.",
      "The slot also hands over `onUpdateModelValue`, but `CopilotChatInput` emits `update:modelValue` (listener `onUpdate:modelValue`), so `v-bind` never wires typing back: with \"hi\" typed, `button[aria-label=\"Send message\"]` is `disabled`. Enter still sends.",
    ],
  },
  {
    title: "Custom Components: `CustomMessageView` is never defined — the conversation disappears",
    tone: "warn",
    body: "Vue warns `Failed to resolve component: CustomMessageView` and renders nothing in the message area; messages are sent and answered but never shown.",
  },
  {
    title: "Two levels deep: `CustomToolbarAction` is never defined",
    body: "Vue warns `Failed to resolve component: CustomToolbarAction`; the message renders with an empty toolbar slot.",
  },
  {
    title: "Three levels deep crashes when used as printed",
    tone: "warn",
    body: "The fragment binds `v-bind=\"assistantProps\"` with nothing that defines `assistantProps` (vue-tsc TS2339). Rendered alone it throws `TypeError: Cannot read properties of undefined (reading 'content')` inside `CopilotChatAssistantMessage`. It only works pasted into the two-level example's slot, which the page does not say.",
  },
  {
    title: "`labels` prop: the page's example is a type error",
    tone: "warn",
    body: "vue-tsc: `Type '\"Ask your agent anything…\"' is not assignable to type '\"Type a message...\"'` (and the same for `chatDisclaimerText`). The installed `CopilotChatLabels` is `typeof CopilotChatDefaultLabels`, a `const` object, so only the default strings type-check. At runtime the labels apply correctly (placeholder and disclaimer change).",
  },
  {
    title: "Two different files are both titled SupportChat.vue",
    body: "The welcome-screen and assistant-message examples share a file name. The second is kept here as `SupportChatAssistant.vue`.",
  },
  {
    title: "Fragments with no imports, and no provider anywhere",
    body: "Six of the nine snippets are bare template fragments with no `<script>` or imports; none shows a `CopilotKitProvider` or runtime. Harness adds the imports (marked) and one provider per tab. `.welcome-card`, `.reviewed-badge`, `.support-disclaimer`, `.my-custom-messages` are never styled on the page, so they render as plain markup.",
  },
  {
    title: "What works as printed",
    body: "Welcome screen (`onSubmitMessage` sends \"Show my open tickets\"), assistant `toolbar-items` (\"Reviewed\" badge), Tailwind classes on `CopilotChatMessageView`, the props-override `v-bind=\"slotProps\"` + `data-testid`, and labels at runtime.",
  },
];

const sources: SourceRef[] = [
  { title: "SupportChat.vue — welcome-screen slot (verbatim)", file: "frontend/src/routes/custom-look-and-feel/slots/SupportChat.vue", region: "slots-welcome" },
  { title: "SupportChat.vue — assistant-message slot (verbatim, renamed)", file: "frontend/src/routes/custom-look-and-feel/slots/SupportChatAssistant.vue", region: "slots-assistant" },
  { title: "Disclaimer slot (fragment)", file: "frontend/src/routes/custom-look-and-feel/slots/Disclaimer.vue" },
  { title: "Tailwind classes (fragment)", file: "frontend/src/routes/custom-look-and-feel/slots/TailwindClasses.vue", region: "slots-tailwind" },
  { title: "Props override (fragment)", file: "frontend/src/routes/custom-look-and-feel/slots/PropsOverride.vue", region: "slots-props-override" },
  { title: "Custom components (fragment)", file: "frontend/src/routes/custom-look-and-feel/slots/CustomComponents.vue" },
  { title: "Two levels deep (fragment)", file: "frontend/src/routes/custom-look-and-feel/slots/TwoLevels.vue" },
  { title: "Three levels deep (fragment)", file: "frontend/src/routes/custom-look-and-feel/slots/ThreeLevels.vue" },
  { title: "Labels (fragment)", file: "frontend/src/routes/custom-look-and-feel/slots/Labels.vue", region: "slots-labels" },
  { title: "Runtime — default → sample_agent (harness)", file: "frontend/server/runtimes/custom-look-and-feel-slots.ts", region: "slots-runtime" },
  { title: "Doc snapshot — custom-look-and-feel_slots.md", file: "doc-snapshot/pages/custom-look-and-feel_slots.md" },
];
</script>

<template>
  <RouteNotes
    path="/custom-look-and-feel/slots"
    :what="[
      'Swapping one piece of the prebuilt chat — welcome screen, message list, assistant toolbar, composer disclaimer — through Vue named and scoped slots, while CopilotChat keeps the runtime connection and streaming.',
      'The demo has one tab per snippet, in page order, each in its own provider so a broken one cannot take the others down.',
    ]"
    :try-it="{
      prompts: ['(Welcome screen tab) click “Show my open tickets”', 'Say hi in 3 words'],
      expect: 'Welcome tab: the button sends the message. Assistant tab: a “Reviewed” badge in the toolbar. Labels tab: new placeholder and disclaimer.',
      fail: 'Disclaimer tab shows no disclaimer and a disabled Send button; Custom component tab shows no messages; Three levels tab crashes — all from the page’s code (findings).',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
