// Server Tools — https://docs.copilotkit.ai/server-tools  ("Defining a tool")
// The page's src/copilotkit.ts, verbatim. The page never exports anything
// from it; the last line is harness glue so the runtime can register it.
//#region defining-a-tool
import { BuiltInAgent, defineTool } from "@copilotkit/runtime/v2";
import { z } from "zod";

const getWeather = defineTool({
  name: "getWeather",
  description: "Get the current weather for a location",
  parameters: z.object({
    location: z.string().describe("The location's name"),
  }),
  execute: async ({ location }) => {
    // Your implementation here
    return { temperature: 72, condition: "sunny", location };
  },
});

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  tools: [getWeather],
  maxSteps: 2                   //Important for tool calls
});
//#endregion

export { builtInAgent }; // harness: the page exports nothing
