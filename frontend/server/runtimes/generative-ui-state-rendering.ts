/**
 * State Rendering — https://docs.copilotkit.ai/vue/deepagents/generative-ui/state-rendering
 *
 * The page's Vue code addresses an agent called `researcher`; its React step
 * says `sample_agent`. Neither is registered anywhere on the page. Both keys
 * point at the page's own TypeScript Deep Agent (backend/src/stateRendering.ts).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-state-rendering",
  runtime: new CopilotRuntime({
    agents: {
      researcher: deepAgent("state_rendering_agent"),
      default: deepAgent("state_rendering_agent"),
    },
  }),
  description: "State Rendering — state_rendering_agent as researcher",
});
