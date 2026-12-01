<script setup lang="ts">
import RouteNotes, { type Finding, type SourceRef } from "@/components/RouteNotes.vue";

const findings: Finding[] = [
  {
    title: "Not reachable from the Vue + Deep Agents docs",
    tone: "warn",
    body: "The guide is served only at the doc root (`/server-tools`). `/vue/deepagents/server-tools` returns the soft-404 shell (`<title>deepagents</title>`, `.md` → `Not found`), and the Vue section's own Built-in agent page is a placeholder that links to \"the docs root\" instead.",
  },
  {
    title: "The page prints no frontend code at all",
    body: "Its callout sends the reader to `useFrontendTool` / `useRenderTool` (React hook names, linked to the doc-root React pages). The demo's chat is harness code — the Vue Quickstart's provider + `CopilotChat` pointed at this page's runtime.",
  },
  {
    title: "Four of five snippets fail to load as printed",
    tone: "warn",
    body: [
      "Only \"Defining a tool\" carries imports. \"Multiple tools\" is titled `src/copilotkit.ts` again, has no imports and re-declares `builtInAgent` (appending it to the first file is a redeclaration error; loading it alone gives `ReferenceError: defineTool is not defined`). \"Complex Zod schemas\" and \"Error handling\" fail the same way; \"Multi-step\" fails with `ReferenceError: BuiltInAgent is not defined`.",
      "Even with imports added, the snippets call `search`, `db.tickets`, `db.users` and `searchFlights`, none of which the page defines. The demo's status strip shows each module's load error live.",
    ],
  },
  {
    title: "The first snippet works as printed",
    body: "Raw run against `default` (\"What is the weather in Paris?\") on 2026-11-13: `TOOL_CALL_START getWeather` → `TOOL_CALL_RESULT {\"temperature\":72,\"condition\":\"sunny\",\"location\":\"Paris\"}` → streamed text → `RUN_FINISHED` (`openai.responses`, `gpt-6-luna`). `maxSteps: 2` is enough for one tool call plus the answer. `CopilotChat` shows only the final text; no tool-call card is rendered because the page registers no renderer.",
  },
  {
    title: "\"Error handling\" claim holds (harness probe)",
    body: "The page's `getUser` cannot run (`db` undefined), so `harness-error-probe` keeps its shape with the lookup stubbed to throw. The thrown error reaches the model as `TOOL_CALL_RESULT content: \"Error: No user found with email: bob@example.com\"` and the model relays it — the run does not fail.",
  },
  {
    title: "Callout: tools are ignored in factory mode",
    body: "Not exercised here; the factory-mode page (`/backend/custom-agent`) covers it. Note that callout names `convertToolDefinitionsToVercelAITools`, while the Custom Agent page's \"With Tools\" example uses `convertToolsToVercelAITools` (frontend tools) — both exist in `@copilotkit/runtime/v2` 1.87.0.",
  },
];

const sources: SourceRef[] = [
  { title: "src/copilotkit.ts — \"Defining a tool\" (registered as default)", file: "frontend/server/pages/built-in-agent-server-tools/copilotkit.ts" },
  { title: "\"Multiple tools\" (fails to load)", file: "frontend/server/pages/built-in-agent-server-tools/copilotkit.multiple-tools.ts" },
  { title: "\"Complex Zod schemas\" (fails to load)", file: "frontend/server/pages/built-in-agent-server-tools/complex-schemas.ts" },
  { title: "\"Error handling\" (fails to load)", file: "frontend/server/pages/built-in-agent-server-tools/error-handling.ts" },
  { title: "\"Multi-step tool calling\" (fails to load)", file: "frontend/server/pages/built-in-agent-server-tools/multi-step.ts" },
  { title: "The page runtime (harness)", file: "frontend/server/runtimes/built-in-agent-server-tools.ts" },
  { title: "Demo (harness chat)", file: "frontend/src/routes/built-in-agent/server-tools/Demo.vue" },
];
</script>

<template>
  <RouteNotes
    path="/built-in-agent/server-tools"
    :what="[
      'A `BuiltInAgent` with a server-side tool declared through `defineTool` and a Zod schema. The tool runs inside the runtime process; the model sees its JSON result and answers from it. `maxSteps` controls how many model/tool round-trips one run may take.',
      'The demo registers the page\'s first snippet as `default`, plus a harness probe for the error-handling claim. The strip at the bottom of the demo lists every other snippet and the error it throws when loaded as printed.',
    ]"
    :try-it="{
      prompts: ['What is the weather in Paris?', 'Is it sunny in Tokyo?'],
      expect: 'The agent calls getWeather and answers with 72° and sunny for the named place. Switch to “harness: throwing getUser” and ask to look up bob@example.com — the agent reports that no user was found.',
      fail: 'No answer: OPENAI_API_KEY missing in frontend/.env or the runtime is restarting.',
    }"
    :findings="findings"
    :sources="sources"
  />
</template>
