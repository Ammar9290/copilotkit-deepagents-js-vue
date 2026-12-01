// Copilot Runtime — "The default agent", verbatim. Also titled
// app/api/copilotkit/[[...slug]]/route.ts; imports BuiltInAgent but not
// CopilotRuntime.
//#region default-agent
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    // Frontend components use this agent unless given another agentId.
    default: new BuiltInAgent({ model: "openai:gpt-6-luna" }),
  },
});
//#endregion

export { runtime }; // harness
