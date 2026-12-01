// Advanced Configuration — https://docs.copilotkit.ai/advanced-configuration
// Verbatim snippet. The page prints it with no imports; the import line and
// the export line are harness glue.
import { BuiltInAgent } from "@copilotkit/runtime/v2"; // harness: missing on the page
//#region url-download
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  urlDownload: { // [!code highlight:4]
    allowedHosts: ["cdn.example.com", "*.example-uploads.com"],
    maxBytes: 10 * 1024 * 1024,
  },
});
//#endregion

export { agent }; // harness: the page exports nothing
