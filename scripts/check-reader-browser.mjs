import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat, mkdir, writeFile } from "node:fs/promises";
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
const editorialDir = process.env.QA_EDITORIAL_DIR;
const editorialRecords = [];
const record = async (label, fn) => {
  try { await fn(); console.log("PASS " + label); }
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
async function captureEditorial(page, path, viewport) {
  if (!editorialDir) return;
  await page.evaluate(() => window.scrollTo(0,0));
  // Force only images in the captured viewport to decode; preserve production
  // lazy loading. An empty image frame is not acceptable review evidence.
  const imageEvidence = await page.evaluate(async () => {
    const images = [...document.images].filter(img => {
      const rect = img.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && rect.bottom > 0 &&
        rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
    });
    for (const img of images) img.loading = "eager";
    const decoded = await Promise.all(images.map(async img => {
      try { await img.decode(); return { src: img.currentSrc, width: img.naturalWidth }; }
      catch { return { src: img.currentSrc || img.getAttribute("src"), width: 0 }; }
    }));
    return decoded;
  });
  assert(imageEvidence.every(img => img.width > 0), "All first-viewport images must decode: " + path);
  const file = (path === "/" ? "home" : path.replace(/^\/+|\/+$/g,"").replaceAll("/","__")) + ".jpg";
  const relative = viewport.width + "/" + file;
  await mkdir(resolve(editorialDir,String(viewport.width)),{recursive:true});
  const record = await page.evaluate(() => {
    const main = document.querySelector("main");
    const visible = el => Boolean(el.getClientRects().length) && getComputedStyle(el).visibility !== "hidden";
    return {
      title: document.title,
      h1: [...document.querySelectorAll("h1")].filter(visible).map(el=>el.innerText.trim()),
      mainCount: document.querySelectorAll("main").length,
      headings: [...(main?.querySelectorAll("h2,h3,h4")??[])].filter(visible).map(el=>({level:el.tagName,text:el.innerText.trim()})),
      firstScreen: (main?.innerText??"").slice(0,650),
      visibleMainWords: (main?.innerText??"").trim().split(/\s+/).filter(Boolean).length,
      imagesWithoutAlt: [...(main?.querySelectorAll("img:not([alt])")??[])].map(el=>el.getAttribute("src")),
      nextReading: main?.querySelector("[data-next-title]")?.getAttribute("href")??null,
      publicExternalLinks: [...new Set([...(main?.querySelectorAll("a[href]")??[])].map(el=>el.getAttribute("href")).filter(href=>/^https?:\/\//i.test(href??"")&&!href.startsWith("https://darrendang.com/")))].sort()
    };
  });
  await page.screenshot({path:resolve(editorialDir,relative),type:"jpeg",quality:82,animations:"disabled",timeout:30000});
  editorialRecords.push({path,viewport:viewport.width,screenshot:relative,decodedViewportImages:imageEvidence,...record});
}
async function captureReviewSection(page, path, selector, name, viewport) {
  if (!editorialDir) return;
  await open(page,path);
  const section = page.locator(selector);
  assert.equal(await section.count(),1,"One review section: " + path + " " + selector);
  await section.evaluate(async el => {
    const images = [...el.querySelectorAll("img")].filter(img=>img.getClientRects().length);
    for (const img of images) img.loading="eager";
    await Promise.all(images.map(img=>img.decode()));
  });
  const folder=resolve(editorialDir,String(viewport.width),"sections");
  await mkdir(folder,{recursive:true});
  await section.screenshot({path:resolve(folder,name+".jpg"),type:"jpeg",quality:82,animations:"disabled",timeout:30000});
}
async function checkShelfCovers(page) {
  const images = page.locator("#book-journey img[data-shelf-cover]");
  assert.equal(await images.count(), 5, "Five covers on the Books shelf");
  const sizes = [];
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate(img => img.decode());
    const dims = await image.evaluate(img => {
      const rect = img.getBoundingClientRect();
      const frame = img.parentElement;
      const style = getComputedStyle(frame);
      return { src: img.getAttribute("src"), selected: new URL(img.currentSrc).pathname,
        srcset: img.getAttribute("srcset"), width: rect.width, height: rect.height,
        naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight,
        frameWidth: frame.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) };
    });
    assert(dims.naturalWidth > 0 && dims.width > 0 && dims.height > 0, "Shelf cover loads");
    assert.equal(dims.selected, dims.src, "Use exact fixed cover file");
    assert(!dims.srcset, "No incorrect density descriptors for fixed cover");
    assert(Math.abs(dims.width / dims.height - dims.naturalWidth / dims.naturalHeight) < .015,
      "Preserve shelf cover proportions: " + dims.src);
    assert(dims.width >= Math.min(dims.frameWidth, 112) - 2,
      "Cover must fill its allotted width up to the desktop cap: " + JSON.stringify(dims));
    sizes.push(dims.width);
  }
  assert(Math.max(...sizes) - Math.min(...sizes) <= 2,
    "All five shelf covers have the same visual width: " + JSON.stringify(sizes));
  if (page.viewportSize().width <= 640) {
    assert(Math.min(...sizes) >= 76, "Mobile cover artwork must be meaningfully visible: " + JSON.stringify(sizes));
  }
  console.log("Books shelf cover widths: " + JSON.stringify(sizes));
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
        await captureEditorial(page,path,viewport);
        const closing = page.locator("[data-writing-close]");
        if (await closing.count()) {
          const next = closing.locator("[data-next-title]");
          assert.equal(await next.count(), 1, "Exactly one next-reading invitation");
          assert(await next.isVisible(), "Next reading visible without JavaScript");
          assert((await closing.locator("[data-reading-connection]").innerText()).trim(), "Explain the connection");
          assert(await closing.locator("[data-theme-links] a").count(), "Offer a return to a theme");
          closings++;
        }
        if (path === "/books/") await checkShelfCovers(page);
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
    if (editorialDir) {
      for (const [path,selector,name] of [
        ["/books/","#book-journey","books-shelf"],
        ["/letters/","#catalog","letters-catalog"],
        ["/papers/","#short-essays","short-essays"],
        ["/writing/","section[aria-labelledby=recent-writing]","recent-writing"],
        ["/the-way/music/","#journey","music-languages"],
        ["/letters/bo-oi/","#connected-reading","father-letter-continuation"],
        ["/letters/to-zachary-phi-tam/","article[data-zachary-letter] figure:nth-of-type(2)","zachary-graduation-photo"],
      ]) {
        await record(viewport.width+"px review section "+name,()=>captureReviewSection(page,path,selector,name,viewport));
      }
    }
    await context.close();
  }

  // With scripts enabled, exercise intentional navigation rather than an automatic feed.
  const context = await isolated({ width: 390, height: 844 }, true);
  const page = await context.newPage();
  await record("390px Books shelf cover consistency", async () => {
    await open(page, "/books/");
    await checkShelfCovers(page);
  });
  await record("Direct publication discovery and music access", async () => {
    await open(page, "/letters/");
    const titles = page.locator("#catalog ul li a");
    assert.equal(await titles.count(),11,"All eleven letters directly visible in the default catalog");
    for (const title of await titles.all()) assert(await title.isVisible(),"Letter title must not require disclosure");
    assert(await page.locator('#catalog a[href="/letters/to-zachary-phi-tam/"]').isVisible(),"Zachary letter reachable directly from the catalog");
    assert(await page.locator('#catalog a[href="/letters/to-madison-the-light-you-bring/"]').isVisible(),"Madison letter reachable directly from the catalog");
    assert(await page.locator('#catalog').evaluate(el => Boolean(el.compareDocumentPosition(document.getElementById("reading-guide")) & Node.DOCUMENT_POSITION_FOLLOWING)), "Letters catalog before optional guide");
    await open(page, "/papers/");
    assert(await page.locator('#short-essays').evaluate(el => Boolean(el.compareDocumentPosition(document.getElementById("reading-guide")) & Node.DOCUMENT_POSITION_FOLLOWING)), "Short essays before longer papers");
    await open(page, "/writing/");
    assert(await page.locator('#recent-writing').evaluate(el => Boolean(el.compareDocumentPosition(document.getElementById("themes")) & Node.DOCUMENT_POSITION_FOLLOWING)), "Recent writing before the thematic maps");
    assert(await page.getByRole("navigation",{name:"Browse by format",exact:true}).locator('a[href="/the-way/music/"]').isVisible(),"Direct music entry in Writing");
    assert(await page.locator('footer nav[aria-label="Publications"] a[href="/the-way/music/"]').isVisible(),"Music available in the shared footer");
  });
  await record("Madison birthday slideshow and three song versions", async () => {
    await open(page, "/letters/to-madison-the-light-you-bring/");
    const video = page.locator("#birthday-video video");
    assert.equal(await video.count(), 1);
    assert(await video.isVisible());
    assert.equal(await video.locator("source").getAttribute("src"), "/videos/The%20Light%20You%20Bring_Madison_Github.mp4");
    assert.equal(await video.getAttribute("autoplay"), null);
    const audio = page.locator("#madisons-song audio");
    assert.equal(await audio.count(), 3);
    const details = page.locator("#lyrics");
    assert.equal(await details.getAttribute("open"), null);
    assert((await page.locator("article[data-madison-letter]").innerText()).includes("Mom and Dad"));
  });
  await record("Zachary letter graduation photograph and original song", async () => {
    await open(page, "/letters/to-zachary-phi-tam/");
    const article = page.locator('article[data-zachary-letter]');
    const figures = article.locator("figure");
    assert.equal(await figures.count(), 2, "Show the grandmother and graduation photographs");
    assert.equal(await figures.nth(1).locator("img").getAttribute("alt"), "Zachary in his Naval Academy dress whites with his family at graduation.");
    assert(await figures.nth(1).locator("figcaption").innerText().then(value => value.includes("Naval Academy graduation")), "Caption the family graduation photograph");
    const player = page.locator("#phi-tam-song audio");
    assert.equal(await player.locator("source").getAttribute("src"), "/audio/Song%20Phi%20Tam%20%28v%205%2C0%20v6%29.mp3");
    assert.equal(await player.getAttribute("autoplay"), null, "Never autoplay a family song");
  });
  await record("Natural default family-letter continuation", async () => {
    for (const [from,to,optional] of [
      ["/letters/bo-oi/","/letters/me-oi/","/papers/building-human-capacity/"],
      ["/letters/the-way-is-not-my-way/","/letters/know-where-you-came-from-then-keep-going/","/ideas/leadership-is-not-indispensability/"],
    ]) {
      await open(page,from);
      const next = page.locator("[data-writing-close] [data-next-title]");
      assert.equal(await next.getAttribute("href"),to,"Preserve the natural default family transition");
      const related = page.locator("details[data-further-reading]");
      assert(!(await related.evaluate(el=>el.open)),"Cross-domain reading is optional");
      await related.locator("summary").click();
      assert(await related.locator('a[href='+JSON.stringify(optional)+']').isVisible(),"Retain the former intellectual connection");
    }
  });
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
  await record("Recent writing and direct catalog discovery", async () => {
    await open(page, "/writing/");
    const shortcuts = page.getByRole("navigation", {name: "On this page"});
    await shortcuts.locator('a[href="#recent-writing"]').click();
    await page.waitForURL("**/writing/#recent-writing");
    assert(await page.locator("#recent-writing").isVisible());
    await shortcuts.locator('a[href="#catalog"]').click();
    await page.waitForURL("**/writing/#catalog");
    await page.locator("#sort").selectOption("newest");
    await page.waitForURL(url => url.searchParams.get("sort") === "newest");
    const dates = await page.locator("#catalog time").evaluateAll(times => times.filter(el => el.getClientRects().length).map(el => el.getAttribute("datetime")));
    assert(dates.includes("2026-11-12") && dates.includes("2026-10-14"), "Show supported letter dates");
    assert.deepEqual(dates, [...dates].sort().reverse(), "Dated titles sorted newest first");
  });
  await record("Accent-insensitive writing search", async () => {
    await open(page, "/writing/#catalog");
    await page.locator("#search").fill("Bo Oi");
    await page.getByRole("status").filter({hasText:/1 work/}).waitFor({state:"visible",timeout:10000});
    assert(await page.locator('#catalog a[href="/letters/bo-oi/"]').isVisible(), "Bố Ơi found");
  });
  // Check the intended sequence, not merely the appearance of a next link.
  for (const slug of ["leadership", "personal-discovery"]) {
    await record("Guided reading: " + slug, async () => {
      await open(page, "/reading-paths/" + slug + "/");
      const stops = page.locator('main ol[aria-label="Suggested reading order"] a');
      const expected = await stops.evaluateAll(links => links.map(a => a.getAttribute("href")));
      expected.push(await page.locator('nav[aria-label="Continue reading"] a').first().getAttribute("href"));
      assert(expected.length === 4, "Three reading stops and one final destination");
      assert(expected.slice(0, -1).every(href => href?.endsWith("?path=" + slug)), "Each selected stop belongs to the chosen guide");
      await stops.first().click();
      await page.waitForURL(base + expected[0], { waitUntil: "domcontentloaded" });
      for (let i=0; i<expected.length-1; i++) {
        const current = new URL(page.url());
        assert.equal(current.pathname + current.search, expected[i], "Exact current guide stop");
        const next = page.locator('[data-next-reading="journey"] [data-next-title]');
        try {
          await next.waitFor({state:"visible",timeout:15000});
        } catch (error) {
          throw new Error("At " + page.url() + ", expected " + expected[i+1] + "; closing: " +
            (await page.locator("[data-writing-close]").innerText().catch(() => "(missing)")) + "; " + error.message);
        }
        assert.equal(await page.locator("[data-writing-close] [data-next-title]:visible").count(),1);
        assert.equal(await next.getAttribute("href"), expected[i+1], "Correct next guide stop");
        await next.focus();
        await page.keyboard.press("Enter");
        await page.waitForURL(base + expected[i+1], {waitUntil:"domcontentloaded"});
      }
      await page.goBack({waitUntil:"domcontentloaded"});
      const restored = page.locator('[data-next-reading="journey"] [data-next-title]');
      await restored.waitFor({state:"visible"});
      assert.equal(await restored.getAttribute("href"), expected.at(-1), "Back restores chosen path");
      await page.goForward({waitUntil:"domcontentloaded"});
      await page.waitForURL(base + expected.at(-1));
      // Shared direct URLs retain the independent, non-guided recommendation.
      await open(page, expected[0].split("?")[0]);
      const direct = page.locator('[data-next-reading="work"] [data-next-title]');
      await direct.waitFor({state:"visible"});
      assert.equal(await page.locator('[data-next-reading="journey"] [data-next-title]:visible').count(), 0);
    });
  }
  await context.close();
  const staticContext = await isolated({width:390,height:844}, false);
  const staticPage = await staticContext.newPage();
  for (const slug of ["leadership","personal-discovery"]) {
    await record("Guided reading without JavaScript: " + slug, async () => {
      await open(staticPage, "/reading-paths/" + slug + "/");
      const stops = staticPage.locator('main ol[aria-label="Suggested reading order"] a');
      const expected = await stops.evaluateAll(links => links.map(a => a.getAttribute("href")));
      expected.push(await staticPage.locator('nav[aria-label="Continue reading"] a').first().getAttribute("href"));
      assert(expected.length === 4 && expected.slice(0,-1).every(href => href?.endsWith("?path=" + slug)), "No-script guide contains the three intended works");
      await stops.first().click();
      await staticPage.waitForURL(base + expected[0]);
      for (let i=0;i<expected.length-1;i++) {
        const direct = staticPage.locator('[data-next-reading="work"] [data-next-title]');
        assert.equal(await direct.count(), 1, "One direct reading at " + staticPage.url());
        assert(await direct.isVisible(), "Direct reading remains available");
        const summary = staticPage.locator("[data-writing-close] noscript details summary");
        await summary.focus();
        await staticPage.keyboard.press("Enter");
        // Select the exact planned link rather than a generic recommendation.
        const link = staticPage.locator("[data-writing-close] noscript details a").filter({hasText:/.+/});
        const hrefs = await link.evaluateAll(links => links.map(a=>a.getAttribute("href")));
        assert(hrefs.includes(expected[i+1]), "No-script guide link for this stop");
        const target = staticPage.locator("[data-writing-close] noscript details a[href=" + JSON.stringify(expected[i+1]) + "]");
        assert(await target.isVisible(), "The chosen next stop is visible");
        await target.focus();
        await staticPage.keyboard.press("Enter");
        await staticPage.waitForURL(base + expected[i+1]);
      }
    });
  }
  await staticContext.close();
} finally {
  if (browser) await browser.close();
  if (editorialDir) {
    await mkdir(editorialDir,{recursive:true});
    await writeFile(resolve(editorialDir,"review-index.json"),JSON.stringify({revision:manifest.revision,publicPages:manifest.pages.length,records:editorialRecords,failures},null,2)+"\n");
  }
  await new Promise(done => server.close(done));
}
console.log("Browser QA: " + layouts + " responsive page layouts, " + closings + " connected-reading checks, " + coverChecks +
  " cover checks, " + contrastChecks + " computed contrast samples; " + failures.length + " findings.");
if (editorialDir) {
  console.log("Editorial review evidence: "+editorialRecords.length+" initial-viewport captures and page records.");
  assert.equal(editorialRecords.length,manifest.pages.length*viewports.length,"Every public route needs a review record at both widths");
}
if (failures.length) { console.error(failures.join("\n")); process.exitCode = 1; }
