// Model Selection — https://docs.copilotkit.ai/model-selection
// Verbatim snippet, printed on the page with no imports; the import line and
// the export line are harness glue.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // harness: missing on the page
//#region google
const agent = new BuiltInAgent({
  model: "google:gemini-3.8-flash",
});
//#endregion

export { agent }; // harness: the page exports nothing
