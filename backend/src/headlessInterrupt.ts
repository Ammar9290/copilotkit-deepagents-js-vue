/**
 * Agent behind the Headless Interrupts route.
 *
 * https://docs.copilotkit.ai/vue/deepagents/human-in-the-loop/headless
 *
 * harness: the Headless Interrupts page prints NO backend at all (no agent in
 * either language, no runtime). Its Vue code only needs "an agent registered
 * as `interrupt-headless` that pauses with an interrupt". The closest agent the
 * docs print is the TypeScript Deep Agent on the sibling useInterrupt page,
 * which interrupts before its first model call, so this graph re-exports it
 * unchanged. Its own graph id keeps the route traceable to its page.
 */
export { agent } from "./useInterrupt.js";
