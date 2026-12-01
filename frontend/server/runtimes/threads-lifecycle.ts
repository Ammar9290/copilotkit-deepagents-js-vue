/**
 * Thread History Lifecycle — https://docs.copilotkit.ai/vue/deepagents/threads-lifecycle
 *
 * HARNESS RUNTIME, not the page's. The page's own `server.ts` requires
 * `new CopilotKitIntelligence({ apiKey: process.env.CPK_INTELLIGENCE_API_KEY! })`
 * plus an undefined `agent` and `verifyAppSession`; this repo has no
 * Intelligence key. What runs instead is the runtime's local-threads mode:
 * an SSE runtime with an InMemoryAgentRunner (keeps each thread's events in
 * memory, so /connect can replay them until the process restarts) and a static
 * `identifyUser` — which the Thread Lifecycle page itself says is acceptable
 * only for a single-user demo. Without identifyUser the runtime refuses
 * thread listing with HTTP 403 (ThreadsConfig access: "owner" default).
 */
//#region threads-lifecycle-runtime
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/threads-lifecycle",
  runtime: new CopilotRuntime({
    agents: {
      default: deepAgent("sample_agent"),
      "my-agent": deepAgent("sample_agent"),
    },
    runner: new InMemoryAgentRunner(),
    // harness: static single-user identity (no auth in this repo)
    identifyUser: () => ({ id: "demo-user", name: "Demo User" }),
  }),
  description: "Thread History Lifecycle — sample_agent, InMemoryAgentRunner + static identifyUser (no Intelligence)",
});
//#endregion
