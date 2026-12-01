/**
 * Fully Headless UI — https://docs.copilotkit.ai/vue/deepagents/custom-look-and-feel/headless-ui
 *
 * The page prints no runtime. Both snippets call `useAgent({ agentId: "my-agent" })`
 * and the wrapper sets `agent-id="my-agent"`, so that key is registered
 * (plus `default`, which the runtime expects to exist).
 */
//#region headless-ui-runtime
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/custom-look-and-feel-headless-ui",
  runtime: new CopilotRuntime({
    agents: {
      default: deepAgent("sample_agent"),
      "my-agent": deepAgent("sample_agent"),
    },
  }),
  description: "Headless UI — sample_agent as default + my-agent",
});
//#endregion
