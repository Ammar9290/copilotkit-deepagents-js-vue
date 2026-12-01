// MCP Servers — https://docs.copilotkit.ai/mcp-servers
// Verbatim snippet including its own imports; only the export line is glue.
//#region mcp-clients
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { createMCPClient } from "@ai-sdk/mcp";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

// Create a persistent client at startup
const transport = new StreamableHTTPClientTransport(
  new URL("https://my-mcp-server.example.com/mcp"),
);
const client = await createMCPClient({ transport });

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  mcpClients: [client], // [!code highlight]
});
//#endregion

export { builtInAgent }; // harness: the page exports nothing
