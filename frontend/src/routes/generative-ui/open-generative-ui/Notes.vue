<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Frontend is React-only",
    tone: "warn",
    body: [
      "Both `page.tsx` snippets use `<CopilotKit runtimeUrl agent openGenerativeUI>` from `@copilotkit/react-core/v2`. The prose says to render a plain `<CopilotChat />` and that `CopilotKit` auto-registers the renderer — React names on a Vue page. The Vue equivalent (`CopilotKitProvider`, `openGenerativeUI` prop, `CopilotChat agent-id`) exists in `@copilotkit/vue` 1.87.0 but is never shown.",
      "harness: `HarnessApp.vue` is that Vue equivalent, using the page's `sandbox-functions.ts` verbatim.",
    ],
  },
  {
    title: "Porting trap: the prop must be bound camelCase",
    tone: "warn",
    body: "Writing the React prop the Vue way, `:open-generative-ui=\"…\"`, normalises to `openGenerativeUi` and is dropped: Vue warns \"Extraneous non-props attributes (open-generative-ui)\" and the sandbox functions silently never register. It has to be `:openGenerativeUI` (the provider's own JSDoc warns about the same for `generativeUI`). Hit while building this route.",
  },
  {
    title: "Snippets are fragments: the runtime and the advanced page.tsx",
    tone: "warn",
    body: [
      "The runtime block is `runtime: new CopilotRuntime({ … }),` cut out of an enclosing object, indented, with `agents` coming from code that is not shown (`// @ts-ignore -- see main route.ts`). harness: `agents` maps `open-gen-ui` and `open-gen-ui-advanced` to the Deep Agent; the fragment is kept verbatim inside a harness object.",
      "The advanced `page.tsx` block breaks off after `</CopilotKit>` (no `);` or `}`) and continues straight into `sandbox-functions.ts` with no separator or filename — the name comes only from `import … from \"./sandbox-functions\"`. `Chat`, `useConfigureSuggestions` and `openGenUiSuggestions` are imported/used but never shown; the minimal page's `VISUALIZATION_DESIGN_SKILL` is undefined.",
    ],
  },
  {
    title: "`sandbox-functions.ts` does not type-check against Vue's `SandboxFunction`",
    tone: "info",
    body: "vue-tsc: `TS2322 … Types of property 'handler' are incompatible … Type 'unknown' is not assignable to type '{ expression: string; }'` — the page types each handler's argument, while `SandboxFunction.handler` in 1.87.0 is `(args: unknown) => unknown`. It runs fine.",
  },
  {
    title: "No agent on the page; its warning omits Deep Agents",
    tone: "info",
    body: "The page says a LangGraph agent built with `createAgent` must add `copilotkitMiddleware` so `generateSandboxedUi` reaches the model. It never names `createDeepAgent` — on a Deep Agents page. harness: `backend/src/openGenUi.ts` applies the same middleware to `createDeepAgent`; verified that the greeting-card prompt streams a sandboxed card.",
  },
];

const sources: SourceRef[] = [
  { title: "Runtime — the page's fragment (+ agents glue)", file: "frontend/server/runtimes/generative-ui-open-generative-ui.ts" },
  { title: "sandbox-functions.ts — the page's code (second half of its page.tsx block)", file: "frontend/src/routes/generative-ui/open-generative-ui/sandbox-functions.ts" },
  { title: "Demo mount — harness Vue equivalent of the advanced page.tsx", file: "frontend/src/routes/generative-ui/open-generative-ui/HarnessApp.vue" },
  { title: "open-gen-ui/page.tsx — as printed (React, not run)", file: "frontend/src/routes/generative-ui/open-generative-ui/printed/open-gen-ui-page.tsx" },
  { title: "open-gen-ui-advanced/page.tsx — as printed (React, not run)", file: "frontend/src/routes/generative-ui/open-generative-ui/printed/open-gen-ui-advanced-page.tsx" },
  { title: "Deep Agent — harness (page prints none)", file: "backend/src/openGenUi.ts", region: "open-gen-ui-agent" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/open-generative-ui"
    :what="[
      'Open-ended generative UI: the agent writes HTML, CSS and JS through the `generateSandboxedUi` tool, and the runtime\'s `openGenerativeUI` middleware streams it into a sandboxed iframe in the chat — styles, then markup, then scripts.',
      'Sandbox functions let the generated page call back into the host (`Websandbox.connection.remote.<name>(…)`); this demo registers the page\'s `evaluateExpression` and `notifyHost`.',
    ]"
    :try-it="{
      prompts: ['build me a simple greeting card', 'Build a small calculator UI. When it loads, immediately call the host\'s notifyHost function with the message \'calculator ready\', and compute results with the host\'s evaluateExpression function.'],
      expect: 'A bordered card (e.g. \'Hello, Friend!\') renders inline above a one-line reply. For the calculator, the browser console logs `[open-gen-ui/advanced] notifyHost: calculator ready` (verified 2026-11-13) and `evaluateExpression …` when you press =.',
      fail: 'Text only: the agent never saw `generateSandboxedUi` (middleware missing) or `/info` lacks `openGenerativeUIEnabled`. \'Agent open-gen-ui-advanced not found\': the runtime was restarting — reload.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
