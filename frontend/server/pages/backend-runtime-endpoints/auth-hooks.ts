// Runtime HTTP endpoints — "Authenticating requests", the `onRequest`
// snippet verbatim. It is a bare `createCopilotExpressHandler({...})`
// expression using a `runtime` it does not define; the harness lines reuse
// the single-route snippet's runtime and mount the result on an Express app.
import express from "express"; // harness
import { createCopilotExpressHandler } from "@copilotkit/runtime/v2/express"; // harness: not imported on the page
import { runtime } from "./route.single-route"; // harness
const app = express(); // harness
const authHandler = // harness: the page prints a bare expression
//#region on-request
createCopilotExpressHandler({
  runtime,
  basePath: "/api/copilotkit",
  hooks: {
    onRequest: ({ request }) => {
      if (!request.headers.get("authorization")) {
        throw new Response("Unauthorized", { status: 401 });
      }
    },
  },
});
//#endregion
app.use(authHandler); // harness

export { app }; // harness
