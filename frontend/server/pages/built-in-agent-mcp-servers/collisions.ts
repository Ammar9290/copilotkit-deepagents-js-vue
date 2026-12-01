// MCP Servers — https://docs.copilotkit.ai/mcp-servers
// Verbatim snippet, printed on the page with no imports; the import line and
// the export line are harness glue.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // harness: missing on the page
//#region collisions
const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  mcpServers: [
    { type: "http", url: "https://staging.example.com/mcp", name: "staging" }, // [!code highlight]
    { type: "http", url: "https://prod.example.com/mcp", name: "production" }, // [!code highlight]
  ],
});
// Both servers expose `search`, so the model sees `staging_search` and `production_search`.
//#endregion

export { builtInAgent }; // harness: the page exports nothing
