/**
 * Slots — https://docs.copilotkit.ai/vue/deepagents/custom-look-and-feel/slots
 *
 * The page prints no runtime and every snippet renders `<CopilotChat>` with no
 * agent-id, i.e. the runtime's `default` agent: sample_agent here.
 */
//#region slots-runtime
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/custom-look-and-feel-slots",
  runtime: new CopilotRuntime({ agents: { default: deepAgent("sample_agent") } }),
  description: "Slots — sample_agent as default",
});
//#endregion
