// Advanced Configuration — https://docs.copilotkit.ai/advanced-configuration
// Verbatim snippet. The page prints it with no imports; the import line and
// the export line are harness glue.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // harness: missing on the page
//#region multi-step
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  maxSteps: 5, // [!code highlight]
  tools: [searchDocs, createTicket],
});
//#endregion

export { agent }; // harness: the page exports nothing
