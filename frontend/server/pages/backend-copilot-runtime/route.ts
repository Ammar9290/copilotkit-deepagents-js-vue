// Copilot Runtime — https://docs.copilotkit.ai/vue/deepagents/backend/copilot-runtime
// "Setting up the runtime": the page's app/api/copilotkit/[[...slug]]/route.ts
// (a Next.js App Router file on a Vue page), verbatim. Mounted by
// server/runtimes/backend-copilot-runtime.ts.
//#region setup
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    // your agents go here
  },
  runner: new InMemoryAgentRunner(),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
//#endregion
