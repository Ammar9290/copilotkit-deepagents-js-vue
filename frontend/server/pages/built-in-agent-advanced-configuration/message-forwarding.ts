// Advanced Configuration — https://docs.copilotkit.ai/advanced-configuration
// Verbatim snippet. The page prints it with no imports; the import line and
// the export line are harness glue.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // harness: missing on the page
//#region message-forwarding
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  forwardSystemMessages: true,    // Forward system-role messages
  forwardDeveloperMessages: true, // Forward developer-role messages (as system messages)
});
//#endregion

export { agent }; // harness: the page exports nothing
