/**
 * Programmatic Control — https://docs.copilotkit.ai/vue/deepagents/programmatic-control
 *
 * The page prints no runtime (its setup block is "skipped: not bundled for
 * deepagents"). AgentTrigger.vue calls `useAgent({ agentId: "sales" })`, so
 * `sales` is registered — backed by sample_agent, which has no sales data.
 */
//#region programmatic-control-runtime
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/programmatic-control",
  runtime: new CopilotRuntime({
    agents: {
      default: deepAgent("sample_agent"),
      sales: deepAgent("sample_agent"),
    },
  }),
  description: "Programmatic Control — sample_agent as default + sales",
});
//#endregion
