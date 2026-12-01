/**
 * Agent backing the Fixed Schema A2UI route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/generative-ui/a2ui/fixed-schema
 *
 * The page prints this agent in Python only (steps 2 and 3). This file is the
 * TypeScript reading of it, written by the harness — there is nothing to copy:
 *
 *   from copilotkit import a2ui      →  no TypeScript equivalent. `@copilotkit/sdk-js`
 *                                       1.87.0 exports no `a2ui` (its index only has
 *                                       get/withForwardedHeaders), so there is no
 *                                       load_schema / create_surface /
 *                                       update_components / update_data_model / render.
 *   class Flight(TypedDict)          →  a zod object, same 13 string fields
 *   @tool def search_flights(...)    →  tool(..., { name: "search_flights" })
 *   create_deep_agent(tools=[search_flights, ...], ...)
 *                                    →  createDeepAgent({ tools: [searchFlights] })
 *
 * harness: the five `a2ui.*` helpers below are hand-written to emit the v0.9
 * operations the overview page describes, wrapped in the `{ "a2ui_operations":
 * [...] }` envelope that `@ag-ui/a2ui-middleware` (`tryParseA2UIOperations`)
 * looks for in a tool result.
 *
 * harness: `a2ui/schemas/flight_schema.json` is written by this repo. Step 1
 * only names its path; the page prints one Button from it (kept verbatim in
 * the file), never the schema itself.
 */

//#region fixed-schema-agent
import { readFileSync } from "node:fs";

import { createDeepAgent } from "deepagents";
import { tool } from "langchain";
import { z } from "zod";

import { MODEL } from "./shared.js";

// harness: stand-in for the Python SDK's `copilotkit.a2ui` module.
const BASIC_CATALOG = "https://a2ui.org/specification/v0_9/basic_catalog.json";
const a2ui = {
  load_schema: (url: URL): unknown[] => JSON.parse(readFileSync(url, "utf8")),
  create_surface: (surfaceId: string) => ({
    version: "v0.9",
    createSurface: { surfaceId, catalogId: BASIC_CATALOG },
  }),
  update_components: (surfaceId: string, components: unknown[]) => ({
    version: "v0.9",
    updateComponents: { surfaceId, components },
  }),
  update_data_model: (surfaceId: string, value: Record<string, unknown>) => ({
    version: "v0.9",
    updateDataModel: { surfaceId, path: "/", value },
  }),
  render: ({ operations }: { operations: unknown[] }) => JSON.stringify({ a2ui_operations: operations }),
};

const Flight = z.object({
  id: z.string(),
  airline: z.string(),
  airlineLogo: z.string(),
  flightNumber: z.string(),
  origin: z.string(),
  destination: z.string(),
  date: z.string(),
  departureTime: z.string(),
  arrivalTime: z.string(),
  duration: z.string(),
  status: z.string(),
  statusIcon: z.string(),
  price: z.string(),
});

const SURFACE_ID = "flight-search-results";
const FLIGHT_SCHEMA = a2ui.load_schema(new URL("./a2ui/schemas/flight_schema.json", import.meta.url));

const searchFlights = tool(
  async ({ flights }) =>
    a2ui.render({
      operations: [
        a2ui.create_surface(SURFACE_ID),
        a2ui.update_components(SURFACE_ID, FLIGHT_SCHEMA),
        a2ui.update_data_model(SURFACE_ID, { flights }),
      ],
    }),
  {
    name: "search_flights",
    description: "Search for flights and display results as rich cards.",
    schema: z.object({ flights: z.array(Flight) }),
  },
);

export const agent = createDeepAgent({
  model: MODEL,
  tools: [searchFlights],
  // harness: the page elides everything after `tools` with `...`. There is no
  // flight data source, so the model is told to invent the results.
  systemPrompt:
    "You help users find flights. When asked for flights, invent 3 plausible results and call " +
    "`search_flights` with them. Afterwards reply with one short sentence.",
});
//#endregion
