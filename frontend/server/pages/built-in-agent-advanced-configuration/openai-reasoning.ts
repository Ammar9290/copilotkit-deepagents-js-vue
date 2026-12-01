// Advanced Configuration — https://docs.copilotkit.ai/advanced-configuration
// Verbatim snippet. The page prints it with no imports; the import line and
// the export line are harness glue.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // harness: missing on the page
//#region openai-reasoning
// OpenAI reasoning models (`gpt-6-luna`) with reasoning effort
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  providerOptions: { // [!code highlight:3]
    openai: { reasoningEffort: "high" },
  },
});
//#endregion

export { agent }; // harness: the page exports nothing
