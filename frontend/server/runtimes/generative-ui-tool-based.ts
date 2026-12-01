/**
 * Components as Tools — https://docs.copilotkit.ai/vue/deepagents/generative-ui/tool-based
 *
 * The page prints no runtime; its App.vue points at `/api/copilotkit`.
 * harness: the standard per-page runtime, tool_based_agent as `default`.
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-tool-based",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("tool_based_agent") } }),
  description: "Components as Tools — tool_based_agent (harness runtime; page prints none)",
});
