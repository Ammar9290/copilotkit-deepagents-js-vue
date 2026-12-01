/**
 * Inspector — https://docs.copilotkit.ai/vue/deepagents/inspector
 *
 * The page prints no runtime and no Vue code. A plain runtime with
 * sample_agent as `default` gives the Inspector one agent to list. No
 * Intelligence is configured (this repo has no CPK_INTELLIGENCE_API_KEY), so
 * Rich Threads / Learning are expected to be locked.
 */
//#region inspector-runtime
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/inspector",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("sample_agent") } }),
  description: "Inspector — sample_agent as default",
});
//#endregion
