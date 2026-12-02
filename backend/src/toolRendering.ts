/**
 * Agent backing the Tool Call Rendering route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/generative-ui/tool-rendering
 *
 * The page's TypeScript tab (`agent.ts`), verbatim.
 *
 * Note the argument is `location`. The page's Vue renderer declares
 * `parameters: z.object({ city: z.string() })` and reads `parameters.city`.
 */

//#region tool-rendering-agent
import { createDeepAgent } from "deepagents";
import { tool } from "langchain";
import { z } from "zod";

const getWeather = tool(
  (args) => {
    return `The weather for ${args.location} is 70 degrees.`;
  },
  {
    name: "get_weather",
    description: "Get the weather for a given location.",
    schema: z.object({
      location: z.string().describe("The location to get weather for"),
    }),
  }
);

export const agent = createDeepAgent({
  model: "openai:gpt-6-luna",
  tools: [getWeather],
  systemPrompt: "You are a helpful assistant.",
});
//#endregion
