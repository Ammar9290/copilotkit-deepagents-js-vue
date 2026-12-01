<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Every frontend file is React",
    tone: "warn",
    body: [
      "`page.tsx`, `chat.tsx` and `hashbrown-renderer.tsx` use `@copilotkit/react-core/v2`, React context/`memo`, and `@hashbrownai/react` (`useUiKit`, `useJsonParser`, `exposeComponent`). There is no Vue code and no mention of a Vue Hashbrown binding; the route does not port it.",
      "The chat wiring relies on React `CopilotChat`'s `messageView.assistantMessage` prop; Vue's `CopilotChat` (`@copilotkit/vue` 1.87.0) has slots instead, and the page does not say how to map one onto the other.",
    ],
  },
  {
    title: "Imported files and the agent are not shown",
    tone: "warn",
    body: "`./charts/pie-chart`, `./charts/bar-chart`, `./metric-card`, `./types` (`SalesStage`) and `./suggestions` are deferred to the Code tab. The renderer's header comment names the agent `src/agents/byoc_hashbrown_agent.py`; it is not on the page, and neither is the runtime (`/api/copilotkit-declarative-hashbrown`, agent `declarative-hashbrown-demo`).",
  },
  {
    title: "Pinned to a beta",
    tone: "info",
    body: "`@hashbrownai/core` / `@hashbrownai/react` `0.5.0-beta.4`, plus `recharts` — all React-side, none installed here.",
  },
  {
    title: "harness agent + runtime; what the demo shows",
    tone: "info",
    body: "`backend/src/hashbrown.ts` is a Deep Agent prompted to the page's stated envelope (`{ \"ui\": [ { \"<component>\": { \"props\": … } } ] }`, chart `data` as a JSON string), served as `default`. In a plain Vue chat the envelope arrives as raw text (verified 2026-11-13) — the backend half works, the rendering half does not exist for Vue.",
  },
];

const sources: SourceRef[] = [
  { title: "page.tsx — as printed (React, not run)", file: "frontend/src/routes/generative-ui/hashbrown/printed/page.tsx" },
  { title: "chat.tsx — as printed (React, not run)", file: "frontend/src/routes/generative-ui/hashbrown/printed/chat.tsx" },
  { title: "hashbrown-renderer.tsx — as printed (React, not run)", file: "frontend/src/routes/generative-ui/hashbrown/printed/hashbrown-renderer.tsx" },
  { title: "Deep Agent — harness, written to the page's output contract", file: "backend/src/hashbrown.ts", region: "hashbrown-agent" },
  { title: "Runtime — harness (page prints none)", file: "frontend/server/runtimes/generative-ui-hashbrown.ts" },
  { title: "Demo mount — harness", file: "frontend/src/routes/generative-ui/hashbrown/HarnessApp.vue" },
];
</script>

<template>
  <RouteNotes
    path="/generative-ui/hashbrown"
    :what="[
      'Streaming generative UI through Hashbrown: the agent emits one `{ ui: [...] }` JSON envelope and a React UI kit parses it progressively, rendering metric cards, charts, deal cards and Markdown as the JSON arrives.',
      'All of that rendering is React (`@hashbrownai/react`). The demo shows only the agent side of the contract in a plain Vue chat.',
    ]"
    :try-it="{
      prompts: ['Show me a Q4 sales summary'],
      expect: 'Broken by design here: a raw `{ \'ui\': [ … ] }` JSON envelope in a normal assistant bubble — no metric cards, charts or deal cards.',
      fail: 'Prose instead of JSON: the agent ignored its contract prompt.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
