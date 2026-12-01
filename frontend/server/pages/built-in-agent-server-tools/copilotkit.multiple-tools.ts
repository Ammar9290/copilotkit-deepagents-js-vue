// Server Tools — "Multiple tools". Also titled src/copilotkit.ts on the page,
// printed with NO imports and re-declaring `builtInAgent`. Loaded on its own
// (the alternative, appending it to copilotkit.ts, is a redeclaration error).
// It references `search` and `db`, which the page never defines.
//#region multiple-tools
const searchDocs = defineTool({
  name: "searchDocs",
  description: "Search the documentation for relevant articles",
  parameters: z.object({
    query: z.string().describe("The search query"),
  }),
  execute: async ({ query }) => {
    const results = await search(query);
    return { results, count: results.length };
  },
});

const createTicket = defineTool({
  name: "createTicket",
  description: "Create a support ticket",
  parameters: z.object({
    title: z.string().describe("Ticket title"),
    priority: z.enum(["low", "medium", "high"]).describe("Ticket priority"),
    description: z.string().describe("Detailed description of the issue"),
  }),
  execute: async ({ title, priority, description }) => {
    const ticket = await db.tickets.create({ title, priority, description });
    return { ticketId: ticket.id, status: "created" };
  },
});

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  tools: [searchDocs, createTicket], // [!code highlight]
  maxSteps: 2                        
});
//#endregion

export { builtInAgent }; // harness
