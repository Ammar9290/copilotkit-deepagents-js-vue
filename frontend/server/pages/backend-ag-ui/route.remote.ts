// Write your own AG-UI agent — "Remote agents: use HttpAgent", verbatim.
// AGENT_URL is not set in this repo.
//#region remote
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: { default: new HttpAgent({ url: process.env.AGENT_URL! }) },
  runner: new InMemoryAgentRunner(),
});
//#endregion

export { runtime }; // harness
