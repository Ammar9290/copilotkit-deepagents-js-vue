/**
 * Frontend Tools — https://docs.copilotkit.ai/vue/deepagents/frontend-tools
 *
 * The page prints no runtime for this feature. Harness: one runtime whose
 * `default` agent is the page's Deep Agent (frontend_tools_agent).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/frontend-tools",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("frontend_tools_agent") } }),
  description: "Frontend Tools — frontend_tools_agent as default",
});
