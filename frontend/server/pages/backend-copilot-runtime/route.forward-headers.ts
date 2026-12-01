// Copilot Runtime — "Configuring the policy", verbatim (no imports; `myAgent`
// is never defined on the page).
//#region forward-headers
const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  forwardHeaders: {
    // Strip additional headers on top of the default denylist:
    deny: ["x-internal-debug"],
    denyPrefixes: ["x-acme-"],
  },
});
//#endregion

export { runtime }; // harness
