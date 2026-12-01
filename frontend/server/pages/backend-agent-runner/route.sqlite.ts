// AgentRunner and persistence — the SqliteAgentRunner route.ts, verbatim.
// `./data/threads.db` resolves against the process cwd (frontend/).
//#region sqlite
import { CopilotRuntime, BuiltInAgent } from "@copilotkit/runtime/v2";
import { SqliteAgentRunner } from "@copilotkit/sqlite-runner";

const runtime = new CopilotRuntime({
  agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
  runner: new SqliteAgentRunner({ dbPath: "./data/threads.db" }),
});
//#endregion

export { runtime }; // harness
