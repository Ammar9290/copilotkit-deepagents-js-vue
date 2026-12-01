/**
 * Governed Action Approval UI — https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/governed-actions
 *
 * The page prints no runtime for this feature. Harness: one runtime whose
 * `default` agent is the page's Deep Agent (governed_actions_agent).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/human-in-the-loop-governed-actions",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("governed_actions_agent") } }),
  description: "Governed Action Approval UI — governed_actions_agent as default",
});
