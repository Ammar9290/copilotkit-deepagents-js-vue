/**
 * Prebuilt Components — https://docs.copilotkit.ai/vue/deepagents/prebuilt-components
 * (+ /chat, /sidebar, /popup, /chat-controls)
 *
 * The page prints no runtime. Its snippets address `agent-id="my-agent"`
 * (Chat / Sidebar / Popup / toggle-button) and the feedback snippet uses no
 * agent-id (=> `default`), so both keys are registered here, each backed by
 * the general-purpose Deep Agent `sample_agent`.
 */
//#region prebuilt-components-runtime
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/prebuilt-components",
  runtime: new CopilotRuntime({
    agents: {
      default: deepAgent("sample_agent"),
      "my-agent": deepAgent("sample_agent"),
    },
  }),
  description: "Prebuilt Components — sample_agent as default + my-agent",
});
//#endregion
