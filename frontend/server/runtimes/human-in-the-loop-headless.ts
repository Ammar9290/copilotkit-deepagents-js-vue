/**
 * Headless Interrupts — https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/headless
 *
 * The page's Vue code addresses `interrupt-headless`; the page shows no
 * runtime and no agent. That key (and `default`) point at
 * headless_interrupt_agent, which re-exports the useInterrupt page's Deep Agent.
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/human-in-the-loop-headless",
  runtime: new CopilotRuntime({
    agents: {
      "interrupt-headless": deepAgent("headless_interrupt_agent"),
      default: deepAgent("headless_interrupt_agent"),
    },
  }),
  description: "Headless Interrupts — headless_interrupt_agent as interrupt-headless",
});
