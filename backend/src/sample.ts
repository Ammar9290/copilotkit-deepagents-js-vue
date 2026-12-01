/**
 * The general-purpose Deep Agent behind every route whose doc page is about
 * the frontend (prebuilt components, slots, headless UI, threads, runtime…)
 * rather than about a specific agent capability.
 *
 * No Vue doc page prints a Deep Agent. This is the shape the Deep Agents
 * Quickstart (React/TypeScript tab) uses: createDeepAgent + one tool +
 * copilotkitMiddleware, which is what forwards frontend tools and context.
 */

//#region sample-agent
import { createDeepAgent } from "deepagents";
import { copilotkitMiddleware } from "@copilotkit/sdk-js/langgraph";
import { tool } from "langchain";
import { z } from "zod";

import { MODEL } from "./shared.js";

const getWeather = tool(
  async ({ location }) => `The weather in ${location} is sunny.`,
  {
    name: "get_weather",
    description: "Get the weather for a given location.",
    schema: z.object({
      location: z.string().describe("The location to get the weather for"),
    }),
  },
);

export const agent = createDeepAgent({
  model: MODEL,
  tools: [getWeather],
  middleware: [copilotkitMiddleware],
  systemPrompt: "You are a helpful research assistant.",
});
//#endregion
