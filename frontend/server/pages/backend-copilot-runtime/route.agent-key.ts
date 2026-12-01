// Copilot Runtime — "Which name identifies an agent", verbatim (no imports
// on the page; `HttpAgent` and `CopilotRuntime` come from nowhere).
//#region agent-key
const runtime = new CopilotRuntime({
  agents: {
    // `my_agent` is the key — the one string the frontend may ask for.
    my_agent: new HttpAgent({ url: "http://localhost:8000/" }),
  },
});
//#endregion

export { runtime }; // harness
