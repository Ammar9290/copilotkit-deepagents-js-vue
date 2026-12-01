/**
 * Shared State — https://docs.copilotkit.ai/vue/deepagents/shared-state
 *
 * The page prints no runtime. It addresses `agent-id="workspace"`, so the key
 * is `workspace` (no `default`). Harness: one runtime whose
 * `workspace` agent is the page's Deep Agent (shared_state_agent).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/shared-state",
  runtime: new CopilotRuntime({ agents: { workspace: deepAgent("shared_state_agent") } }),
  description: "Shared State — shared_state_agent as workspace",
});
