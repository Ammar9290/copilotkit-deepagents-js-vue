// Runtime HTTP endpoints — https://docs.copilotkit.ai/vue/deepagents/backend/runtime-endpoints
// "Single-route mode": the page's `app/api/copilotkit/route.ts (Express)`.
// The snippet calls `app.use(...)` on an `app` it never creates; the two
// harness lines below create it, and the last line exports it.
import express from "express"; // harness: the page never creates `app`
const app = express(); // harness
//#region single-route
import { CopilotRuntime, BuiltInAgent } from "@copilotkit/runtime/v2";
import { createCopilotExpressHandler } from "@copilotkit/runtime/v2/express";

const runtime = new CopilotRuntime({
  agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
});

app.use(
  createCopilotExpressHandler({
    runtime,
    basePath: "/api/copilotkit",
    mode: "single-route",
  }),
);
//#endregion

export { app, runtime }; // harness
