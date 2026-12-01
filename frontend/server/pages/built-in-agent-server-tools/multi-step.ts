// Server Tools — "Multi-step tool calling", verbatim. `searchDocs`,
// `createTicket` and `getUser` come from other snippets; there is no import.
//#region multi-step
const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  maxSteps: 5, // [!code highlight]
  tools: [searchDocs, createTicket, getUser],
});
//#endregion

export { builtInAgent }; // harness
