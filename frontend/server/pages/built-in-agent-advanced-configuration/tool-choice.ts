// Advanced Configuration — https://docs.copilotkit.ai/advanced-configuration
// Verbatim snippet. The page prints it with no imports; the import line and
// the export line are harness glue.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // harness: missing on the page
//#region tool-choice
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  toolChoice: "auto",       // Let the model decide (default)
  // toolChoice: "required", // Force the model to call a tool
  // toolChoice: "none",     // Disable tool calling
  // toolChoice: { type: "tool", toolName: "searchDocs" }, // Force a specific tool
});
//#endregion

export { agent }; // harness: the page exports nothing
