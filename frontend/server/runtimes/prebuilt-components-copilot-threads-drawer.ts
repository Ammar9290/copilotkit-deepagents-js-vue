/**
 * Threads Drawer — https://docs.copilotkit.ai/vue/deepagents/prebuilt-components/copilot-threads-drawer
 *
 * HARNESS RUNTIME, not the page's. The page prints no runtime at all; it assumes a CLI starter
 * connected to CopilotKit Intelligence, and this repo has no Intelligence key. What runs instead is the runtime's local-threads mode:
 * an SSE runtime with an InMemoryAgentRunner (keeps each thread's events in
 * memory, so /connect can replay them until the process restarts) and a static
 * `identifyUser` — which the Thread Lifecycle page itself says is acceptable
 * only for a single-user demo. Without identifyUser the runtime refuses
 * thread listing with HTTP 403 (ThreadsConfig access: "owner" default).
 */
//#region prebuilt-components-copilot-threads-drawer-runtime
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";

import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

export default definePageRuntime({
  basePath: "/api/pages/prebuilt-components-copilot-threads-drawer",
  runtime: new CopilotRuntime({
    agents: {
      default: deepAgent("sample_agent"),
      support: deepAgent("sample_agent"),
    },
    runner: new InMemoryAgentRunner(),
    // harness: static single-user identity (no auth in this repo)
    identifyUser: () => ({ id: "demo-user", name: "Demo User" }),
  }),
  description: "Threads Drawer — sample_agent, InMemoryAgentRunner + static identifyUser (no Intelligence)",
});
//#endregion
