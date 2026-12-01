/**
 * Hashbrown — https://docs.copilotkit.ai/vue/deepagents/generative-ui/hashbrown
 *
 * The page prints no runtime. harness: the standard per-page runtime,
 * hashbrown_agent as `default`.
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-hashbrown",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("hashbrown_agent") } }),
  description: "Hashbrown — hashbrown_agent (harness runtime; page prints none)",
});
