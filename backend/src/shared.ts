/**
 * Settings every Deep Agent in this backend reads.
 *
 * The Vue doc pages never print a Deep Agent model id — their only model
 * strings are BuiltInAgent's (`openai:gpt-6-luna`), which run in the Copilot
 * Runtime, not here. So the graphs read OPENAI_MODEL and default to gpt-4o,
 * the id the Deep Agents (React) Quickstart uses.
 */

//#region model
/** Bare id, e.g. "gpt-4o". */
// CHANGED: model gpt-6-luna (user's instruction; doc: gpt-4o, the React Deep Agents Quickstart's id)
export const OPENAI_MODEL = process.env.OPENAI_MODEL ?? "gpt-6-luna";

/** Provider-prefixed, what `createDeepAgent({ model })` takes. */
export const MODEL = `openai:${OPENAI_MODEL}`;
//#endregion
