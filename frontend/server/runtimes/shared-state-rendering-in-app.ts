/**
 * Render agent state in your app — https://docs.copilotkit.ai/vue/deepagents/shared-state/rendering-in-app
 *
 * The page prints no runtime for this feature. Harness: one runtime whose
 * `default` agent is the page's Deep Agent (rendering_in_app_agent).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/shared-state-rendering-in-app",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("rendering_in_app_agent") } }),
  description: "Render agent state in your app — rendering_in_app_agent as default",
});
