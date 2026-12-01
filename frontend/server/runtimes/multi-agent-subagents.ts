/**
 * Sub-Agents — https://docs.copilotkit.ai/vue/deepagents/multi-agent/subagents
 *
 * The page prints no runtime for this feature. Harness: one runtime whose
 * `default` agent is the page's Deep Agent (subagents_agent).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/multi-agent-subagents",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("subagents_agent") } }),
  description: "Sub-Agents — subagents_agent as default",
});
