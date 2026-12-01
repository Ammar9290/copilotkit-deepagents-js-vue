/**
 * Agent Read-Only Context — https://docs.copilotkit.ai/vue/deepagents/shared-state/agent-readonly
 *
 * The page prints no runtime for this feature. Harness: one runtime whose
 * `default` agent is the page's Deep Agent (agent_readonly_agent).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/shared-state-agent-readonly",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("agent_readonly_agent") } }),
  description: "Agent Read-Only Context — agent_readonly_agent as default",
});
