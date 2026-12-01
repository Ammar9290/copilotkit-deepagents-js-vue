/**
 * Reads a repo file through the dev server's /__source endpoint (see
 * vite.config.ts) and optionally slices a `#region <name>` out of it.
 *
 * Region markers in any comment syntax are recognised:
 *   // #region name      <!-- #region name -->      # #region name
 * Marker lines themselves are dropped from the output.
 */
export interface SourceFile {
  path: string;
  code: string;
  lineRange?: { start: number; end: number };
  error?: string;
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function regionStart(name?: string): RegExp {
  return name ? new RegExp(`#region\\s+${escapeRe(name)}(\\s|$|-->)`) : /#region\b/;
}

const REGION_END = /#endregion\b/;
const isMarker = (l: string) => /#(end)?region\b/.test(l);

export async function readSource(file: string, region?: string): Promise<SourceFile> {
  let text: string;
  try {
    const res = await fetch(`/__source?file=${encodeURIComponent(file)}`);
    text = await res.text();
    if (!res.ok) return { path: file, code: "", error: text };
  } catch (e) {
    return { path: file, code: "", error: String(e) };
  }

  const lines = text.replace(/\r\n/g, "\n").split("\n");

  if (!region) {
    return { path: file, code: lines.filter((l) => !isMarker(l)).join("\n").trimEnd() };
  }

  const start = lines.findIndex((l) => regionStart(region).test(l));
  if (start === -1) {
    return {
      path: file,
      code: lines.filter((l) => !isMarker(l)).join("\n").trimEnd(),
      error: `#region ${region} not found — showing the whole file`,
    };
  }

  let depth = 0;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (regionStart().test(lines[i])) depth++;
    else if (REGION_END.test(lines[i])) {
      if (depth === 0) {
        end = i;
        break;
      }
      depth--;
    }
  }

  const body = lines.slice(start + 1, end).filter((l) => !isMarker(l));
  const indents = body.filter((l) => l.trim()).map((l) => (l.match(/^\s*/)?.[0].length ?? 0));
  const indent = indents.length ? Math.min(...indents) : 0;
  return {
    path: file,
    code: body.map((l) => l.slice(indent)).join("\n").trimEnd(),
    lineRange: { start: start + 2, end },
  };
}
