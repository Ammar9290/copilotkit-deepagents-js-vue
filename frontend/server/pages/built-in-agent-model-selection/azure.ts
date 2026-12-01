// Model Selection — https://docs.copilotkit.ai/model-selection
// Verbatim snippet including its own imports; only the export line is glue.
//#region azure
import { createAzure } from "@ai-sdk/azure";

const azure = createAzure({
  resourceName: "my-resource",
  apiKey: process.env.AZURE_API_KEY,
});

const agent = new BuiltInAgent({
  model: azure("my-deployment"),
});
//#endregion

export { agent }; // harness: the page exports nothing
