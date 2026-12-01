// MCP Servers — https://docs.copilotkit.ai/mcp-servers
// Verbatim snippet including its own imports; only the export line is glue.
//#region sse
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  mcpServers: [
    {
      type: "sse", // [!code highlight]
      url: "https://my-mcp-server.example.com/sse",
    },
  ],
});
//#endregion

export { builtInAgent }; // harness: the page exports nothing
