import { createRequire } from "node:module";
const require = createRequire(new URL("../autorecorder/package.json", import.meta.url));
const { chromium } = require("playwright");
const [,, outDir, ...paths] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
const errs = [];
p.on("console", m => { if (m.type() === "error") errs.push(m.text().slice(0, 300)); });
p.on("pageerror", e => errs.push("PAGEERROR " + String(e).slice(0, 300)));
for (const spec of paths) {
  const [path, prompt] = spec.split("|");
  await p.goto("http://localhost:5210" + path, { waitUntil: "networkidle" }).catch(e => errs.push(String(e)));
  await p.waitForTimeout(2500);
  if (prompt && await p.locator("textarea").count()) {
    const ta = p.locator("textarea").first();
    await ta.fill(prompt); await ta.press("Enter");
    await p.waitForTimeout(Number(process.env.SHOT_WAIT ?? 15000));
  }
  const name = path.replace(/\//g, "_") || "_root";
  await p.screenshot({ path: `${outDir}/${name}.png`, fullPage: false });
  console.log("shot", path, "errors:", JSON.stringify(errs.splice(0)));
}
await b.close();
