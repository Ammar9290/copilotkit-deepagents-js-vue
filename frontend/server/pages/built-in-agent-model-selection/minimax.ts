// Model Selection — https://docs.copilotkit.ai/model-selection
// Verbatim snippet, printed on the page with no imports; the import line and
// the export line are harness glue.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // harness: missing on the page
//#region minimax
const agent = new BuiltInAgent({
  model: "minimax:MiniMax-M3",
});
//#endregion

export { agent }; // harness: the page exports nothing
