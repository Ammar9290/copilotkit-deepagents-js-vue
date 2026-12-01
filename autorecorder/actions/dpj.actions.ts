/**
 * Handler factories for this repo's Vue demos.
 *
 * Every take is built from the same three moves a tester would make:
 *   1. optionally switch to a tab on the demo (tabbed demos default to tab 1),
 *   2. send the page's prompt(s) and wait for the reply,
 *   3. optionally click something the reply rendered (an approval button, a
 *      time slot, "Add to cart").
 * The take ends on the demo itself (no Notepad note). A page with a
 * `knownIssue` still reports [ISSUE].
 *
 * Built on core helpers only — nothing here reaches into `core/`.
 */
import { type Page } from 'playwright';

import {
  AgentSilentError,
  promptsFor,
  sendPrompt,
  waitForAgentResponseCompletion,
} from '../core/actions';
import { humanClick, humanGlide, sleep } from '../core/overlays/cursor';
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';

export interface VueTakeOptions {
  /** Visible text of a tab/button to click before prompting. */
  tab?: string;
  /** Visible text of a button to click before prompting (e.g. "Open conversation"). */
  clickBefore?: string;
  /** The demo has no text box: its "prompt" is clicking this button. */
  submitByButton?: string;
  /** The demo renders its own input instead of CopilotChat's textarea. */
  inputSelector?: string;
  /** Visible text of a button the reply renders, clicked after it appears. */
  clickAfter?: string;
  /** How many times to click it (e.g. "Add to cart" twice). */
  clickTimes?: number;
  /** Max wait for `clickAfter` to appear. */
  clickTimeoutMs?: number;
  /** Selector for assistant messages when the page renders its own. */
  messageSelector?: string;
  /**
   * The page's documented defect is that no assistant message ever arrives
   * (e.g. a RUN_ERROR, or a frontend-tool-only turn). Don't fail the take on
   * silence; dwell and file the note instead.
   */
  silentOk?: boolean;
}

async function glideAndClick(page: Page, text: string, timeoutMs: number, ctx: ActionContext): Promise<boolean> {
  const target = page
    .locator(`button:has-text("${text}"), [role="tab"]:has-text("${text}"), a:has-text("${text}")`)
    .first();
  const visible = await target.waitFor({ state: 'visible', timeout: timeoutMs }).then(
    () => true,
    () => false,
  );
  if (!visible) {
    ctx.warn(`"${text}" never appeared within ${Math.round(timeoutMs / 1000)}s`);
    return false;
  }
  await target.scrollIntoViewIfNeeded().catch(() => {});
  const box = await target.boundingBox();
  if (box) {
    await humanGlide(page, box.x + box.width / 2, box.y + box.height / 2, 20);
    await sleep(350);
    await humanClick(page);
  } else {
    await target.click();
  }
  return true;
}

export function vueTake(opts: VueTakeOptions = {}): PageActionHandler {
  return async (page: Page, config: PageRecordConfig, _rootPath: string, ctx: ActionContext) => {
    if (opts.tab) {
      await glideAndClick(page, opts.tab, 8000, ctx);
      await sleep(1200);
    }

    if (opts.clickBefore) {
      await glideAndClick(page, opts.clickBefore, 8000, ctx);
      await sleep(1200);
    }

    for (const prompt of promptsFor(config)) {
      let before: number;
      if (opts.submitByButton) {
        before = await page.locator(opts.messageSelector ?? "[data-testid=\"copilot-assistant-message\"]").count();
        if (!(await glideAndClick(page, opts.submitByButton, 10_000, ctx))) {
          ctx.fail(`"${opts.submitByButton}" button never rendered`);
          return;
        }
      } else {
        before = await sendPrompt(page, prompt, { messageSelector: opts.messageSelector, inputSelector: opts.inputSelector });
      }
      try {
        const reply = await waitForAgentResponseCompletion(
          page,
          config.waitAfterPromptMs ?? 4000,
          before,
          opts.messageSelector,
          { startTimeoutMs: ctx.timeouts.replyStartMs, streamTimeoutMs: ctx.timeouts.replyStreamMs },
        );
        if (reply.streamTimedOut) ctx.warn('Reply still streaming at the time limit; the clip may end mid-answer.');
      } catch (e) {
        if (!(e instanceof AgentSilentError)) throw e;
        if (opts.silentOk || opts.clickAfter) {
          // A frontend-tool / HITL turn can end with a rendered card and no
          // text reply. Let the card be the result.
          await sleep(2500);
        } else {
          throw e;
        }
      }
    }

    if (opts.clickAfter) {
      for (let i = 0; i < (opts.clickTimes ?? 1); i++) {
        const ok = await glideAndClick(page, opts.clickAfter, opts.clickTimeoutMs ?? 45_000, ctx);
        if (!ok) {
          ctx.fail(`"${opts.clickAfter}" never rendered`);
          break;
        }
        await sleep(1500);
      }
      // Whatever the click resumed — let it finish on camera.
      await sleep(Math.max(config.waitAfterPromptMs ?? 4000, 4000));
    }

    // Let the result (or the defect) sit on screen at the end of the take.
    // No Notepad issue note: takes end on the demo itself. Pages with a
    // knownIssue still report [ISSUE]; the finding text lives in README §8-9
    // and on each route's notes page.
    await sleep(3500);
  };
}

/** The default for every page: prompt, then reply. */
export const runVueStandard = vueTake();
