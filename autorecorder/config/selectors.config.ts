/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  ADAPT THIS FILE — 2 of 3
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * The DOM contract: how the recorder finds the chat surface it has to drive.
 *
 * This is the file that changes when the *frontend* changes rather than the
 * backend — a React project using CopilotKit's prebuilt components and an
 * Angular one rendering its own chat need different answers here, even though
 * both document the same features.
 *
 * These are Playwright selectors, so `:has-text()` and friends are available.
 * Keep each one as narrow as the app allows; a selector that matches a wrapping
 * container will still "work" and then position the cursor somewhere useless.
 *
 * `npm run doctor --online` checks each of these against a live demo page and
 * reports which ones match nothing, so you find out here rather than by
 * watching seventeen videos.
 */

export interface SelectorContract {
  /** The prompt box. First match wins, so order matters. */
  chatInput: string;

  /**
   * Send control. Optional: when it matches nothing the recorder presses Enter,
   * which is what happens on CopilotKit v2 — its send button carries no `type`,
   * no `aria-label` and no text, only `cpk:` utility classes, so there is
   * nothing stable to target. `doctor --online` reports a no-match as a warning
   * rather than an error for that reason.
   *
   * Worth setting if this frontend has a targetable send button: the cursor then
   * visibly travels to it and clicks, which reads better on video.
   */
  chatSubmit: string;

  /**
   * Assistant messages, used to detect that a reply started and finished.
   * Must match *only* messages — matching a container makes every reply look
   * complete the instant it starts.
   *
   * Pages that replace the message view via a slot need their own selector;
   * pass it per-call rather than changing this default.
   */
  assistantMessage: string;

  /** Any of these appearing means the demo has rendered enough to drive. */
  chatReady: string;

  /** Doc page has painted enough to start reading. */
  docContentReady: string;

  /** Code blocks on the doc page, so the cursor can rest on one. */
  docCodeBlock: string;
}

export const SELECTORS: SelectorContract = {
  // @copilotkit/vue 1.87 ships its own `data-testid` hooks, named differently
  // from the React package's (`copilot-chat-input-*`, not `copilot-chat-textarea`
  // / `copilot-send-button`). Verified against the installed dist.
  chatInput:
    '[data-testid="copilot-chat-input-textarea"], textarea, input[type="text"], [contenteditable="true"]',

  // Disabled until Vue holds the typed text -- doubles as the "is it
  // interactive yet" signal sendPrompt waits on.
  chatSubmit:
    '[data-testid="copilot-chat-input-send"], button[type="submit"], button[aria-label*="Send"]',

  // One element per assistant message, never the list container.
  assistantMessage: '[data-testid="copilot-assistant-message"]',

  // Headless UI renders its own <input aria-label="Message"> and Programmatic
  // Control has no input at all (its "prompt" is a Run agent button), so a
  // rendered input of any kind, or a button, also counts as ready.
  chatReady:
    '[data-testid="copilot-chat-input-textarea"], [data-testid="copilot-chat-view"], textarea, input[type="text"], input[aria-label], main button, button',

  docContentReady: 'h1, article, main, [class*="content"], pre',

  docCodeBlock: 'pre, div[class*="code"], code',
};
