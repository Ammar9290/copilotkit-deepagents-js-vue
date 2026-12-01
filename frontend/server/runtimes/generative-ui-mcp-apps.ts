/**
 * MCP Apps — https://docs.copilotkit.ai/vue/deepagents/generative-ui/mcp-apps
 *
 * "Wire the runtime to your MCP server(s)", `server.ts`, verbatim except the
 * server entry: the page's `https://mcp.example.com/mcp` / `support-tools` is a
 * placeholder, so the harness points it at the page's own first "Example MCP
 * server", Excalidraw (https://mcp.excalidraw.com, Streamable HTTP at /mcp).
 * `agent` is never defined on the page — harness glue binds it to the general
 * Deep Agent (sample_agent), whose copilotkitMiddleware lets the MCP tools the
 * middleware adds to the run reach its model.
 */
import { deepAgent } from "../lib/deep-agent";
import { definePageRuntime } from "../lib/page-runtime";

const agent = deepAgent("sample_agent"); // harness: the page never defines `agent`

//#region mcp-apps-runtime
import { CopilotRuntime } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: { default: agent },
  mcpApps: {
    servers: [
      {
        type: "http",
        url: "https://mcp.excalidraw.com/mcp", // harness: page prints https://mcp.example.com/mcp
        serverId: "excalidraw", // harness: page prints "support-tools"
      },
    ],
  },
});
//#endregion

export default definePageRuntime({
  basePath: "/api/pages/generative-ui-mcp-apps",
  runtime,
  description: "MCP Apps — sample_agent + mcpApps (Excalidraw)",
});
