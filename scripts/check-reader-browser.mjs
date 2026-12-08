import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { createRequire } from "node:module";
import { resolve, extname, sep } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.QA_PLAYWRIGHT_MODULE || "playwright");
const root = resolve("out");
const manifest = JSON.parse(await readFile(resolve(root, "search-manifest.json"), "utf8"));
const mime = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".rsc": "text/x-component",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".woff2": "font/woff2",
  ".mp3": "audio/mpeg", ".mp4": "video/mp4", ".pdf": "application/pdf"
};
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    let file = resolve(root, "." + pathname);
    if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    const info = await stat(file);
    if (info.isDirectory()) file = resolve(file, "index.html");
    const size = (await stat(file)).size;
    res.writeHead(200, { "Content-Type": mime[extname(file).toLowerCase()] ?? "application/octet-stream", "Content-Length": size });
    if (req.method === "HEAD") res.end(); else createReadStream(file).pipe(res);
  } catch { res.writeHead(404).end("Not found"); }
});
await new Promise((done, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", done);
});
const base = "http://127.0.0.1:" + server.address().port;
const failures = [];
const record = async (label, fn) => {
  try { await fn(); }
  catch (error) { failures.push(label + ": " + error.message); console.error("FAIL " + failures.at(-1)); }
};
const coverPaths = [
  "/books/for-those-who-come-after-us/", "/books/wisdom-has-no-rank/",
  "/books/dots/", "/books/the-making-of-the-way/", "/the-way-forward/"
];
const paperPaths = [
  "/papers/leadership-as-an-anchor-amid-change/", "/papers/critical-thinking-is-king/",
  "/papers/building-human-capacity/", "/papers/staying-in-sync/"
];
const viewports = [{ width: 320, height: 800 }, { width: 1440, height: 900 }];
let browser, layouts = 0, closings = 0, contrastChecks = 0, coverChecks = 0;
async function open(page, path) {
  const response = await page.goto(base + path, { waitUntil: "domcontentloaded", timeout: 30000 });
  assert(response?.ok(), "Page did not return HTTP 200: " + path);
  await page.locator("h1").first().waitFor({ state: "visible" });
  await page.evaluate(async () => { await document.fonts.ready; });
}
async function isolated(viewport, javaScriptEnabled) {
  const context = await browser.newContext({ viewport, javaScriptEnabled, reducedMotion: "reduce" });
  await context.route("**/*", route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
  return context;
}
try {
  browser = await chromium.launch({ headless: true });
  for (const viewport of viewports) {
    const context = await isolated(viewport, false);
    const page = await context.newPage();
    const widths = [];
    for (const { url } of manifest.pages) {
      const path = new URL(url).pathname;
      await record(viewport.width + "px " + path, async () => {
        await open(page, path);
        const dimensions = await page.evaluate(() => ({
          viewport: document.documentElement.clientWidth,
          width: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
        }));
        assert(dimensions.width <= dimensions.viewport + 2, "Horizontal overflow: " + dimensions.width + "px for " + dimensions.viewport + "px viewport");
        layouts++;
        const closing = page.locator("[data-writing-close]");
        if (await closing.count()) {
          const next = closing.locator("[data-next-title]");
          assert.equal(await next.count(), 1, "Exactly one next-reading invitation");
          assert(await next.isVisible(), "Next reading visible without JavaScript");
          assert((await closing.locator("[data-reading-connection]").innerText()).trim(), "Explain the connection");
          assert(await closing.locator("[data-theme-links] a").count(), "Offer a return to a theme");
          closings++;
        }
        if (coverPaths.includes(path)) {
          const image = page.locator("main img.development-cover");
          assert.equal(await image.count(), 1, "One detail-page front cover");
          await image.scrollIntoViewIfNeeded();
          await image.evaluate(img => img.decode());
          const dims = await image.evaluate(img => ({ width: img.getBoundingClientRect().width,
            height: img.getBoundingClientRect().height, naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight }));
          assert(dims.naturalWidth > 0 && dims.width > 0, "Cover loads");
          assert(Math.abs(dims.width / dims.height - dims.naturalWidth / dims.naturalHeight) < .015, "Cover proportions preserved");
          widths.push({ path, width: dims.width });
          coverChecks++;
        }
        if (paperPaths.includes(path)) {
          const footer = page.locator("main footer");
          const disclosure = footer.locator("details summary");
          await disclosure.focus();
          await page.keyboard.press("Enter");
          assert(await footer.locator("details").evaluate(el => el.open), "Expand related reading by keyboard");
          const samples = await footer.locator("p, summary, a").evaluateAll(elements => elements.filter(el => el.getClientRects().length).map(el => {
            const rgb = value => (value.match(/[\d.]+/g) ?? []).map(Number);
            const color = rgb(getComputedStyle(el).webkitTextFillColor || getComputedStyle(el).color);
            let bg = [255,255,255];
            for (let p=el; p; p=p.parentElement) {
              const candidate = rgb(getComputedStyle(p).backgroundColor);
              if (candidate.length === 3 || candidate[3] === 1) { bg = candidate; break; }
            }
            const lum = values => values.slice(0,3).map(v => v/255)
              .map(v => v<=.04045 ? v/12.92 : ((v+.055)/1.055)**2.4)
              .reduce((s,v,i) => s+v*[.2126,.7152,.0722][i],0);
            const [hi,lo] = [lum(color),lum(bg)].sort((a,b)=>b-a);
            return { text: el.textContent.trim().slice(0,70), ratio: (hi+.05)/(lo+.05) };
          }));
          assert(samples.length >= 3, "Check disclaimer, disclosure and expanded links");
          for (const sample of samples) {
            assert(sample.ratio >= 4.5, "Low contrast " + sample.ratio.toFixed(2) + ": " + sample.text);
            contrastChecks++;
          }
        }
      });
    }
    await record(viewport.width + "px cover consistency", async () => {
      assert.equal(widths.length, 5);
      assert(Math.max(...widths.map(c=>c.width)) - Math.min(...widths.map(c=>c.width)) <= 2,
        "Cover widths differ: " + JSON.stringify(widths));
    });
    console.log("Static browser pass " + viewport.width + "px: " + manifest.pages.length + " pages attempted; covers " + JSON.stringify(widths));
    await context.close();
  }

  // With scripts enabled, exercise intentional navigation rather than an automatic feed.
  const context = await isolated({ width: 390, height: 844 }, true);
  const page = await context.newPage();
  await record("Mobile keyboard menu", async () => {
    await open(page, "/");
    const menu = page.getByRole("navigation", { name: "Primary" }).locator("summary");
    await menu.focus();
    await page.keyboard.press("Enter");
    assert(await menu.locator("..").evaluate(el => el.open), "Mobile menu opens");
    await page.keyboard.press("Escape");
    assert(!(await menu.locator("..").evaluate(el => el.open)), "Escape closes menu");
    assert(await menu.evaluate(el => el === document.activeElement), "Focus returns to menu");
  });
  await record("Writing theme selection and explicit next read", async () => {
    await open(page, "/writing/");
    const selector = page.locator('[data-theme-choice="family-and-legacy"] a[href="#family-and-legacy"]');
    await selector.focus();
    await page.keyboard.press("Enter");
    await page.waitForURL("**/writing/#family-and-legacy");
    const map = page.locator('[data-writing-theme="family-and-legacy"]');
    assert(await map.isVisible(), "Selected map visible");
    const first = map.locator("ol a").first();
    await first.click();
    await page.waitForURL("**/letters/me-oi/");
    const next = page.locator("[data-writing-close] [data-next-title]");
    await next.scrollIntoViewIfNeeded();
    assert.equal(await next.count(), 1);
    const url = await next.getAttribute("href");
    await next.focus();
    await page.keyboard.press("Enter");
    await page.waitForURL(base + url);
    assert(await page.locator("h1").isVisible());
  });
  await record("Accent-insensitive writing search", async () => {
    await open(page, "/writing/#catalog");
    await page.locator("#search").fill("Bo Oi");
    await page.getByRole("status").filter({hasText:/1 work/}).waitFor({state:"visible",timeout:10000});
    assert(await page.locator('#catalog a[href="/letters/bo-oi/"]').isVisible(), "Bố Ơi found");
  });
  for (const slug of ["leadership", "personal-discovery"]) {
    await record("Guided reading: " + slug, async () => {
      await open(page, "/reading-paths/" + slug + "/");
      const stop = page.locator("main ol a").first();
      const first = await stop.getAttribute("href");
      await stop.click();
      await page.waitForURL(base + first);
      for (let i=0; i<3; i++) {
        const next = page.locator('[data-next-reading="journey"] [data-next-title]');
        await next.waitFor({state:"visible",timeout:15000});
        assert.equal(await page.locator("[data-writing-close] [data-next-title]:visible").count(),1);
        const href = await next.getAttribute("href");
        await next.focus();
        await page.keyboard.press("Enter");
        await page.waitForURL(base + href);
      }
    });
  }
  await context.close();
} finally {
  if (browser) await browser.close();
  await new Promise(done => server.close(done));
}
console.log("Browser QA: " + layouts + " responsive page layouts, " + closings + " connected-reading checks, " + coverChecks +
  " cover checks, " + contrastChecks + " computed contrast samples; " + failures.length + " findings.");
if (failures.length) { console.error(failures.join("\n")); process.exitCode = 1; }
