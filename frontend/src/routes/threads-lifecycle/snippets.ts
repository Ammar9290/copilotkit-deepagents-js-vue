/**
 * Thread & History Lifecycle — "Creating a thread with your own API on the
 * first message": the two bare `ts` blocks, verbatim. Neither declares
 * `config`, `agent`, `copilotkit` or `myApi`; they have no component to live
 * in. Kept as a module so `vue-tsc` reports what a reader pasting them gets.
 * Not imported anywhere.
 */
// harness: export {} so this is a module
export {};

// #region start-conversation
async function startConversation() {
  const { id } = await myApi.createThread();
  config.value?.setActiveThreadId(id, { explicit: true });
}
// #endregion

// #region submit-headless
async function submit(text: string) {
  const current = agent.value;
  if (!current) return;

  const { id } = await myApi.createThread();
  current.threadId = id;
  current.addMessage({ id: crypto.randomUUID(), role: "user", content: text });
  await copilotkit.value.runAgent({ agent: current });
}
// #endregion
