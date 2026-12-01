/**
 * useInterrupt — https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/useInterrupt
 *
 * The page's Vue snippets address `gen-ui-interrupt` (MeetingChat, multiple
 * interrupts, handler) and the implicit `default` (ApprovalPanel has no
 * agentId). The page never shows a runtime registering either; both keys
 * point at the page's own TypeScript Deep Agent (backend/src/useInterrupt.ts).
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/human-in-the-loop-useinterrupt",
  runtime: new CopilotRuntime({
    agents: {
      "gen-ui-interrupt": deepAgent("use_interrupt_agent"),
      default: deepAgent("use_interrupt_agent"),
    },
  }),
  description: "useInterrupt — use_interrupt_agent as gen-ui-interrupt",
});
