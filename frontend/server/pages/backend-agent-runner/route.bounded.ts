// AgentRunner and persistence — https://docs.copilotkit.ai/vue/deepagents/backend/agent-runner
// "Bounding in-memory history": app/api/copilotkit/[[...slug]]/route.ts,
// verbatim (the page shows only the runtime, no handler/exports).
//#region bounded
import { CopilotRuntime, BuiltInAgent, InMemoryAgentRunner } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
  runner: new InMemoryAgentRunner({
    maxThreads: 200,
    maxRunsPerThread: 50,
    maxBytes: 128 * 1024 ** 2, // 128 MiB
  }),
});
//#endregion

export { runtime }; // harness
