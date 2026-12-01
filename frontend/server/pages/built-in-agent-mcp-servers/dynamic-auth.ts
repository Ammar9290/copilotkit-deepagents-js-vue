// MCP Servers — https://docs.copilotkit.ai/mcp-servers
// Verbatim snippet, printed on the page with no imports; the import line and
// the export line are harness glue.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // harness: missing on the page
//#region dynamic-auth
const provider = {
  async tools() {
    if (isTokenExpired()) {
      await currentClient.close();
      currentClient = await createMCPClient({
        transport: makeTransport(getFreshToken()),
      });
    }
    return currentClient.tools();
  },
};

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  mcpClients: [provider],
});
//#endregion

export { builtInAgent }; // harness: the page exports nothing
