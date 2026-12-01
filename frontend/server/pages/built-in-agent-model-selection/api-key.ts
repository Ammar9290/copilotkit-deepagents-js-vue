// Model Selection — https://docs.copilotkit.ai/model-selection
// Verbatim snippet, printed on the page with no imports; the import line and
// the export line are harness glue.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // harness: missing on the page
//#region api-key
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  apiKey: process.env.MY_OPENAI_KEY, // [!code highlight]
});
//#endregion

export { agent }; // harness: the page exports nothing
