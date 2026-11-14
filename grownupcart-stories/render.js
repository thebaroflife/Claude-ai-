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
  // "photo" may be an https URL or a local file: it is embedded as a data URL so the card never depends on hotlinking.
  const asData = async (src) => {
    try {
      let buf, type = "image/jpeg";
      if (/^https?:\/\//.test(src)) {
        const r = await fetch(src, { headers: { "user-agent": "Mozilla/5.0" } });
        if (!r.ok) throw new Error("HTTP " + r.status);
        type = (r.headers.get("content-type") || type).split(";")[0];
        if (!type.startsWith("image/")) throw new Error("not an image");
        buf = Buffer.from(await r.arrayBuffer());
      } else {
        buf = fs.readFileSync(src);
        if (/\.png$/i.test(src)) type = "image/png"; else if (/\.webp$/i.test(src)) type = "image/webp";
      }
      return `data:${type};base64,${buf.toString("base64")}`;
    } catch (e) { console.warn("no photo for", src, "-", e.message, "(using the emoji)"); return null; }
  };
  for (const [i, s0] of list.entries()) {
    const s = { ...s0 }; if (s.photo) s.photo = await asData(s.photo);
    await p.goto(tpl + "?n=" + i + "#" + encodeURIComponent(JSON.stringify(s)), { waitUntil: "networkidle" }); await p.waitForTimeout(300);
    const f = path.join(out, `${String(i + 1).padStart(2, "0")}-${s.cat}-${(s.name || "story").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}.png`);
    await p.locator("#s").screenshot({ path: f }); console.log(f);
  }
  await b.close();
})();
