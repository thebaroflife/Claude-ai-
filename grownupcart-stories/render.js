// Renders @thegrownupcart story cards (1080x1920 PNG) from a JSON list. $0: no AI, just design.
// Usage: node render.js stories.json outDir
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path"), url = require("url");
(async () => {
  const [,, src = "stories.json", out = "out"] = process.argv;
  const list = JSON.parse(fs.readFileSync(src, "utf8"));
  fs.mkdirSync(out, { recursive: true });
  const tpl = url.pathToFileURL(path.join(__dirname, "template.html")).href;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [i, s] of list.entries()) {
    await p.goto(tpl + "#" + encodeURIComponent(JSON.stringify(s)), { waitUntil: "networkidle" }); await p.waitForTimeout(300);
    const f = path.join(out, `${String(i + 1).padStart(2, "0")}-${s.cat}-${(s.name || "story").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}.png`);
    await p.locator("#s").screenshot({ path: f }); console.log(f);
  }
  await b.close();
})();
