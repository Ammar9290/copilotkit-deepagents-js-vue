// Model Selection — https://docs.copilotkit.ai/model-selection
// Verbatim snippet including its own imports; only the export line is glue.
//#region openai-compatible
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { createOpenAI } from "@ai-sdk/openai";

const provider = createOpenAI({
  apiKey: process.env.PROVIDER_API_KEY,
  baseURL: "https://api.example-provider.com/v1",
});

const agent = new BuiltInAgent({
  model: provider.chat("provider-model-id"), // [!code highlight]
});
//#endregion

export { agent }; // harness: the page exports nothing
