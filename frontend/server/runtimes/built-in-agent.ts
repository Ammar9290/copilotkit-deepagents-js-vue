/**
 * Built-in agent — https://docs.copilotkit.ai/vue/deepagents/built-in-agent
 *
 * harness: the page is a placeholder with no code block; its only code is the
 * inline `BuiltInAgent({ model, tools, prompt })`. This runtime fills that
 * signature with the Quickstart's model and one trivial server tool so the
 * demo shows an in-process agent loop. None of it is doc code.
 */
import { BuiltInAgent, CopilotRuntime, defineTool } from "@copilotkit/runtime/v2";
import { z } from "zod";

import { definePageRuntime } from "../lib/page-runtime";

const getServerTime = defineTool({
  name: "getServerTime",
  description: "Returns the runtime process's current time and Node version.",
  parameters: z.object({}),
  execute: async () => ({ now: new Date().toISOString(), node: process.version, pid: process.pid }),
});

export default definePageRuntime({
  basePath: "/api/pages/built-in-agent",
  runtime: new CopilotRuntime({
    agents: {
      default: new BuiltInAgent({
        model: "openai:gpt-6-luna",
        tools: [getServerTime],
        prompt: "You are CopilotKit's Built-in Agent running inside the Copilot Runtime process. Call getServerTime when asked where or when you run.",
        maxSteps: 2,
      }),
    },
  }),
  description: "Built-in agent — harness BuiltInAgent({ model, tools, prompt })",
});
