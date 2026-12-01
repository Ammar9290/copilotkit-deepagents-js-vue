// Advanced Configuration — https://docs.copilotkit.ai/advanced-configuration
// Verbatim snippet. The page prints it with no imports; the import line and
// the export line are harness glue.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // harness: missing on the page
//#region overridable
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  temperature: 0.5,
  overridableProperties: ["model", "temperature", "prompt"], // [!code highlight]
});
//#endregion

export { agent }; // harness: the page exports nothing
