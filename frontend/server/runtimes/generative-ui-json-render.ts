/**
 * JSON Render — https://docs.copilotkit.ai/vue/deepagents/generative-ui/json-render
 *
 * The page prints no runtime (it defers to the demo's Code tab). harness: the
 * standard per-page runtime, json_render_agent as `default`.
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-json-render",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("json_render_agent") } }),
  description: "JSON Render — json_render_agent (harness runtime; page prints none)",
});
