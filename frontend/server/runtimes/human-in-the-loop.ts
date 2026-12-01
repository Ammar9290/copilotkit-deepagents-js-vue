/**
 * HITL Overview — https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop
 *
 * The page prints no runtime for this feature. Harness: one runtime with
 *  - `default` → hitl_agent (Pattern 1, useHumanInTheLoop `schedule_meeting`)
 *  - `hitl-name` → hitl_name_agent (the page's TypeScript Deep Agent that calls
 *    interrupt() from a middleware hook; the page names no agent key for it,
 *    so the key is harness-chosen)
 */
import { CopilotRuntime } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/human-in-the-loop",
  runtime: new CopilotRuntime({
    agents: {
      default: deepAgent("hitl_agent"),
      // harness: the page's interrupt() agent, under a harness-chosen key.
      "hitl-name": deepAgent("hitl_name_agent"),
    },
  }),
  description: "HITL Overview — hitl_agent as default, hitl_name_agent as hitl-name",
});
