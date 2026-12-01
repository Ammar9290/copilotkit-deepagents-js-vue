/**
 * Components and surfaces — https://docs.copilotkit.ai/vue/deepagents/generative-ui/components
 *
 * Step 2 ("Add the runtime and an agent"), Vue tab, `server.ts`, verbatim:
 * a BuiltInAgent in TanStack factory mode on `gpt-6-luna`, an
 * InMemoryAgentRunner, registered as `default`.
 *
 * NOT a Deep Agent. This page lives under /vue/deepagents but its only agent
 * is CopilotKit's BuiltInAgent calling OpenAI through TanStack AI. That is a
 * finding on the route; the code is kept as printed.
 *
 * The page's `createServer(createCopilotNodeListener({ runtime, basePath:
 * "/api/copilotkit", cors: true })).listen(8200, ...)` block is replaced by the
 * harness composer (server.ts), which mounts `runtime` at the basePath below
 * with the same `cors: true`.
 */

//#region components-runtime
import { chat } from "@tanstack/ai";
import { openaiText } from "@tanstack/ai-openai";
import {
  BuiltInAgent,
  convertInputToTanStackAI,
  CopilotRuntime,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  type: "tanstack",
  factory: ({ input, abortController }) => {
    const { messages, systemPrompts, tools } = convertInputToTanStackAI(input);
    return chat({
      adapter: openaiText("gpt-6-luna"),
      messages,
      systemPrompts: [
        "You are a helpful assistant. When a visual answer helps, render it with generative UI.",
        ...systemPrompts,
      ],
      tools,
      abortController,
    });
  },
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  runner: new InMemoryAgentRunner(),
});
//#endregion

import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  // harness: the page mounts at /api/copilotkit on :8200; this route's copy at its own basePath.
  basePath: "/api/pages/generative-ui-components",
  runtime,
  description: "Components and surfaces — BuiltInAgent (TanStack factory) default, verbatim",
});
