/**
 * What the recorder does on each demo page. Every handler is a vueTake()
 * configuration (see dpj.actions.ts): optional tab/click before the prompt,
 * the prompt (or a button that stands in for it), optional clicks on what the
 * reply rendered, then the knownIssue note if the page carries one.
 *
 * `silentOk`: the page's result is a rendered card/state change rather than a
 * text reply, or its documented defect is that no reply arrives.
 */
import { type Page } from 'playwright';

import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runVueStandard, vueTake } from './dpj.actions';

export const ACTION_MAP: Record<string, PageActionHandler> = {
  "quickstart": vueTake(),
  "prebuilt-components": vueTake({"silentOk":false}),
  "custom-look-and-feel-slots": vueTake({"submitByButton":"Show my open tickets","silentOk":false}),
  "custom-look-and-feel-headless-ui": vueTake({"inputSelector":"input[aria-label=Message]","silentOk":true}),
  "programmatic-control": vueTake({"submitByButton":"Run agent","silentOk":true}),
  "copilot-threads-drawer": vueTake({"silentOk":true}),
  "headless-threads": vueTake({"silentOk":false}),
  "generative-ui-mcp-apps": vueTake({"silentOk":true}),
  "generative-ui-tool-rendering": vueTake({"silentOk":true}),
  "generative-ui-tool-based": vueTake({"silentOk":true}),
  "frontend-tools": vueTake({"silentOk":true}),
  "shared-state": vueTake({"silentOk":true}),
  "shared-state-rendering-in-app": vueTake({"silentOk":true}),
  "shared-state-streaming": vueTake({"silentOk":true}),
  "shared-state-agent-readonly": vueTake({"silentOk":true}),
  "human-in-the-loop-governed-actions": vueTake({"clickAfter":"Approve and run","silentOk":true}),
  "generative-ui-state-rendering": vueTake({"silentOk":true}),
  // ADDED (2026-12-08): the result is a rendered table component (expectUi in pages.config.ts), maybe with no text.
  "generative-ui-components": vueTake({"silentOk":true}),
  // ADDED (2026-12-08): Components and surfaces sub-pages; the result is rendered components, maybe with no text.
  "genui-surfaces": vueTake({"silentOk":true}),
  "genui-catalogs": vueTake({"silentOk":true}),
  "genui-standard-catalog": vueTake({"silentOk":true}),
  "genui-state-and-actions": vueTake({"clickAfter":"Add to cart","silentOk":true}),
  "genui-theming": vueTake({"silentOk":true}),
  "genui-transports": vueTake({"silentOk":true}),
  "genui-markdown-mode": vueTake({"silentOk":true}),
  "genui-from-a2ui": vueTake({"silentOk":true}),
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  const handler = ACTION_MAP[config.id] ?? runVueStandard;
  await handler(page, config, rootPath, ctx);
}
