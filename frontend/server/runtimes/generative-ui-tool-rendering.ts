/**
 * Tool Call Rendering — https://docs.copilotkit.ai/vue/deepagents/generative-ui/tool-rendering
 *
 * The page prints no runtime; its App.vue points at `/api/copilotkit`.
 * harness: the standard per-page runtime, tool_rendering_agent as `default`.
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-tool-rendering",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("tool_rendering_agent") } }),
  description: "Tool Rendering — tool_rendering_agent (harness runtime; page prints none)",
});
