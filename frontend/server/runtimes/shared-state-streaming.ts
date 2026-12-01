/**
 * State Streaming — https://docs.copilotkit.ai/vue/deepagents/shared-state/streaming
 *
 * The page's Vue code addresses an agent called `writer`; its React step says
 * `sample_agent`. The page registers neither. All keys point at the page's own
 * TypeScript Deep Agent (backend/src/stateStreaming.ts).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/shared-state-streaming",
  runtime: new CopilotRuntime({
    agents: {
      writer: deepAgent("state_streaming_agent"),
      sample_agent: deepAgent("state_streaming_agent"),
      default: deepAgent("state_streaming_agent"),
    },
  }),
  description: "State Streaming — state_streaming_agent as writer",
});
