// AgentRunner and persistence — "Handling a second run on a busy thread", verbatim.
//#region supersede
import { InMemoryAgentRunner } from "@copilotkit/runtime/v2";

const runner = new InMemoryAgentRunner({ onConcurrentRun: "supersede" });
//#endregion

export { runner }; // harness
