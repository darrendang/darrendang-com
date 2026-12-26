import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, access, readdir } from "node:fs/promises";
import { siteUrl, attribute, decodeHtml, meta, canonicalUrl, schemaObjects, validateManifest } from "./search-utils.mjs";

const manifest = validateManifest(JSON.parse(await readFile("out/search-manifest.json", "utf8")));
assert(manifest, "Search manifest must contain only governed public URLs.");
const titles = new Set(), descriptions = new Set();
const bookPaths = new Set();
const fragmentTargets = new Map();
let responsive = 0;
for (const page of manifest.pages) {
  const pathname = new URL(page.url).pathname;
  const html = await readFile(`out${pathname}index.html`, "utf8");
  const markup = html.replace(/<script\b[\s\S]*?<\/script>/gi, "");
  const ids = [...markup.matchAll(/<[^>]+\sid="([^"]+)"[^>]*>/g)].map(([, id]) => decodeHtml(id));
  fragmentTargets.set(pathname, new Set(ids));
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1];
  const description = meta(html, "description");
  assert(title && !titles.has(title), `Missing/duplicate title: ${page.url}`); titles.add(title);
  assert(description && !descriptions.has(description), `Missing/duplicate description: ${page.url}`); descriptions.add(description);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `One H1: ${page.url}`);
  assert.equal(canonicalUrl(html), page.url);
  assert(!meta(html, "robots").includes("noindex"), `Sitemap must not contain noindex: ${page.url}`);
  assert.equal(meta(html, "og:url"), page.url, `Page-specific Open Graph URL: ${page.url}`);
  assert(meta(html, "og:title") && meta(html, "twitter:title"), `Sharing title: ${page.url}`);
  for (const name of ["og:image", "twitter:image"]) {
    const url = new URL(meta(html, name), siteUrl);
    assert.equal(url.origin, siteUrl, `Approved local preview: ${page.url}`);
    await access(`out${url.pathname}`);
  }
  const schemas = schemaObjects(html);
  const types = schemas.flatMap(s => s["@graph"] ?? [s]).map(s => s["@type"]);
  if (types.includes("Book")) bookPaths.add(pathname);
  if (pathname !== "/") assert.equal(types.filter(t => t === "BreadcrumbList").length, 1, `One breadcrumb schema: ${page.url}`);
  if (pathname.startsWith("/papers/") && pathname !== "/papers/") assert(types.includes("Article"), `Paper article schema: ${page.url}`);
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    assert(/\balt=/.test(tag), `Image alt attribute: ${page.url}`);
    const src = attribute(tag, "src");
    if (src.startsWith("/images/papers/") && src.endsWith(".svg") && attribute(tag, "loading") === "lazy") {
      const svg = (await readFile(`out${src}`, "utf8")).match(/<svg\b[^>]+>/)?.[0];
      for (const size of ["width", "height"]) {
        assert(svg && attribute(svg, size), `Missing figure dimension in ${src}`);
        assert.equal(attribute(tag, size), attribute(svg, size), `Reserve the figure’s space on ${pathname}: ${src}`);
      }
    }
    const candidates = attribute(tag, "srcSet").split(",").map(s => s.trim().split(" ")[0]).filter(s => s.includes("/responsive/"));
    if (candidates.length) responsive++;
    for (const candidate of candidates) await access(`out${candidate}`);
  }
}
for (const path of ["letters/bo-oi", "letters/me-oi", "letters/bo-me", "letters/the-way-was-us", "letters/to-nathan-the-way-you-see"]) await access(`out/${path}/index.html`);
for (const path of ["review", "books/the-making-of-the-way/architecture", "books/wisdom-has-no-rank/test-child-map"]) {
  const html = await readFile(`out/${path}/index.html`, "utf8");
  assert(meta(html, "robots").includes("noindex"), `Preserve noindex boundary: ${path}`);
}
// Public reader submissions stay closed until Darren explicitly reopens them.
const retired = [
  "contribute/index.html", "share/index.html", "share/thank-you/index.html", "shared-wisdom/index.html",
  "review/action/index.html", "review-action.js", "shared-wisdom-public.js", "shared-wisdom-public.css",
  "audio/pass-it-forward-add-your-dot.mp3",
];
const libraryHtml = await readFile("out/writing/index.html", "utf8");
const libraryBody = libraryHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
assert(libraryBody, "The writing library must have a main landmark.");
const libraryLinks = new Set([...libraryBody.matchAll(/<a\b[^>]*>/gi)].map(([tag]) => attribute(tag, "href")));
const indexedUrls = new Set(manifest.pages.map(page => page.url));
const maps = [...libraryBody.matchAll(/<section\b([^>]*\bdata-writing-theme="[^"]+"[^>]*)>([\s\S]*?)<\/section>/g)];
const collection = schemaObjects(libraryHtml).find(schema => schema["@type"] === "CollectionPage");
assert.equal(collection?.mainEntity?.["@type"], "ItemList", "Writing must describe its featured collection.");
const features = collection.mainEntity.itemListElement;
assert.equal(maps.length, 6, "Render the six approved reading maps in public HTML.");
assert.equal(features.length, maps.length, "Structured data should describe the visible featured works.");
const themesByWork = new Map();
const themeIds = new Set();
for (const [index, [, tag, body]] of maps.entries()) {
  const id = attribute(tag, "data-writing-theme");
  assert(id && attribute(tag, "id") === id && !themeIds.has(id), "Each writing map needs a unique link target.");
  themeIds.add(id);
  assert(libraryLinks.has(`#${id}`), `Missing theme selector for ${id}`);
  assert.equal([...body.matchAll(/<a\b[^>]*\bdata-theme-detail[^>]*>/g)].length, 1, `One permanent theme link in ${id}`);
  const route = body.match(/<ol\b[^>]*>([\s\S]*?)<\/ol>/)?.[1];
  assert(route, `Missing ordered reading path in ${id}`);
  const stops = [...route.matchAll(/<a\b[^>]*>/g)].map(([anchor]) => attribute(anchor, "href"));
  assert.equal(new Set(stops).size, 3, `A short path needs three distinct public works in ${id}`);
  assert.equal(stops.length, 3);
  assert.equal(features[index].url, new URL(stops[0], siteUrl).href, `Feature/structured data mismatch in ${id}`);
  for (const [anchor] of body.matchAll(/<a\b[^>]*>/g)) {
    const href = attribute(anchor, "href");
    if (href.startsWith("#")) continue;
    if (anchor.includes("data-theme-detail")) {
      assert.equal(href, `/writing/${id}/`, `Use the matching permanent theme page in ${id}`);
      assert(indexedUrls.has(new URL(href, siteUrl).href), `Missing theme page in sitemap: ${href}`);
      continue;
    }
    assert(indexedUrls.has(new URL(href, siteUrl).href), `Map ${id} points outside the public collection: ${href}`);
    if (!themesByWork.has(href)) themesByWork.set(href, new Set());
    themesByWork.get(href).add(`/writing/${id}/`);
  }
}
// Compare each published format to its complete collection in the exported HTML.
for (const path of ["/books/", "/ideas/", "/letters/", "/papers/"]) {
  const html = await readFile(`out${path}index.html`, "utf8");
  const body = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]?.replace(/<script\b[\s\S]*?<\/script>/gi, "");
  assert(body?.includes("data-collection-guide"), `Provide a reading guide on ${path}`);
  assert(body.includes("data-collection-takeaway"), `Provide a closing connection on ${path}`);
  const schemas = schemaObjects(html).filter(schema => schema["@type"] === "CollectionPage");
  assert.equal(schemas.length, 1, `One CollectionPage should describe ${path}`);
  const [schema] = schemas;
  assert.equal(schema.url, new URL(path, siteUrl).href);
  assert.equal(schema.mainEntity?.["@type"], "ItemList");
  const items = schema.mainEntity.itemListElement;
  const expectedPaths = path === "/books/" ? bookPaths : new Set([...themesByWork.keys()].filter(href => href.startsWith(path)));
  assert(expectedPaths.size > 0, `No known works found for ${path}`);
  const expectedUrls = new Set([...expectedPaths].map(href => new URL(href, siteUrl).href));
  assert.equal(items.length, expectedPaths.size, `One structured entry per published work on ${path}`);
  assert.deepEqual(new Set(items.map(item => item.url)), expectedUrls, `Collection must cover all public works on ${path}`);
  const pageUrl = new URL(path, siteUrl);
  for (const [tag] of body.matchAll(/<a\b[^>]*>/gi)) {
    const target = new URL(attribute(tag, "href"), pageUrl);
    if (target.origin === siteUrl && target.hash && fragmentTargets.has(target.pathname)) {
      assert(fragmentTargets.get(target.pathname).has(decodeURIComponent(target.hash.slice(1))), `Broken collection deep link on ${path}: ${target.href}`);
    }
  }
  // Papers and letters list titles in their catalog after the curated reading guide.
  const catalog = body.match(/<section\b[^>]*\bid="catalog"[^>]*>([\s\S]*?)<\/section>/i)?.[1] ?? body;
  const links = [...catalog.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map(([, tag, text]) => ({
    url: new URL(attribute(tag, "href"), pageUrl).href,
    name: decodeHtml(text.replace(/<[^>]*>/g, "").trim()),
  }));
  let previous = -1;
  for (const [i, item] of items.entries()) {
    assert.equal(item["@type"], "ListItem");
    assert.equal(item.position, i + 1, `Structured list position on ${path}`);
    const index = links.findIndex(link => link.url === item.url && link.name === item.name);
    assert(index > previous, `Link the full title in the listed reading order on ${path}: ${item.name}`);
    previous = index;
  }
}
const titleIndex = libraryBody.match(/<section\b[^>]*\bid="catalog"[^>]*>([\s\S]*?)<\/section>/i)?.[1];
assert(titleIndex, "Provide a title index for checking work-to-work links.");
const catalogTitles = new Map([...titleIndex.matchAll(/<a\b([^>]*)>([^<]+)<\/a>/gi)]
  .map(([, tag, title]) => [attribute(tag, "href"), decodeHtml(title)]));
// Each theme has its own indexable page. Compare the visible works, answer,
// cross-theme link and closing thought to the existing Writing map and catalog.
for (const id of themeIds) {
  const path = "/writing/" + id + "/";
  const url = siteUrl + path;
  assert(indexedUrls.has(url), "Include each theme in the sitemap: " + path);
  const html = await readFile("out" + path + "index.html", "utf8");
  const answer = decodeHtml(html.match(/<p\b[^>]*\bdata-theme-answer[^>]*>([^<]+)<\/p>/)?.[1]);
  assert(answer && answer === meta(html, "description"), "Visible answer must match search description: " + path);
  const map = html.match(/<section\b[^>]*\bid="reading-map"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  const catalog = html.match(/<ul\b[^>]*\bdata-theme-catalog[^>]*>([\s\S]*?)<\/ul>/)?.[1];
  assert(map && catalog, "Include the visual map and further reading: " + path);
  const getLinks = body => [...body.matchAll(/<a\b([^>]*)>([^<]+)<\/a>/g)].map(([, tag, name]) => ({
    name: decodeHtml(name), href: attribute(tag, "href"),
  }));
  const stops = getLinks(map);
  assert.equal(stops.length, 3, "Three featured works: " + path);
  const links = [...stops, ...getLinks(catalog)];
  assert.equal(new Set(links.map(link => link.href)).size, links.length, "No duplicate work: " + path);
  const expected = [...themesByWork].filter(([, themes]) => themes.has(path)).map(([href]) => href);
  assert.deepEqual(new Set(links.map(link => link.href)), new Set(expected), "Theme membership matches Writing: " + path);
  for (const { href, name } of links) assert.equal(name, catalogTitles.get(href), "Use catalog title: " + href);
  const schemas = schemaObjects(html).filter(item => item["@type"] === "CollectionPage");
  assert.equal(schemas.length, 1, "One collection schema: " + path);
  assert.equal(schemas[0].url, url);
  assert.equal(schemas[0].description, answer);
  assert.deepEqual(schemas[0].mainEntity.itemListElement.map(item => ({ name: item.name, href: new URL(item.url).pathname })), links);
  const bridge = [...html.matchAll(/<a\b[^>]*\bdata-theme-bridge[^>]*>/g)].map(([tag]) => attribute(tag, "href"));
  assert(bridge.length === 1 && bridge[0] !== path && indexedUrls.has(siteUrl + bridge[0]), "Link to another public theme: " + path);
  const takeaway = html.match(/<aside\b[^>]*\bid="takeaway"[^>]*>([\s\S]*?)<\/aside>/)?.[1];
  assert(takeaway && takeaway.includes('href="/writing/#' + id + '"'), "Keep map bookmark reachable: " + path);
}

// Readers should see the same examples and connections that search engines receive.
const readerGuides = [
  "/the-way/", "/your-way/", "/use-the-way/", "/dots/", "/the-way-in-motion/",
  "/about/", "/speaking/", "/genome/",
];
for (const path of readerGuides) {
  const url = new URL(path, siteUrl).href;
  const html = await readFile(`out${path}index.html`, "utf8");
  const map = html.match(/<section\b[^>]*\bid="reading-map"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  const takeaway = html.match(/<aside\b[^>]*\bid="takeaway"[^>]*>([\s\S]*?)<\/aside>/)?.[1];
  assert(map && takeaway, `Publish the reading map and takeaway in static HTML: ${path}`);
  const question = decodeHtml(map.match(/<h2>([^<]+)<\/h2>/)?.[1]);
  const steps = [...map.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(([, body], index) => {
    const link = body.match(/<a\b([^>]*)>([^<]+)<\/a>/);
    const href = link && attribute(link[1], "href");
    const name = link && decodeHtml(link[2]);
    const description = decodeHtml(body.match(/<p>([^<]+)<\/p>/)?.[1]);
    assert(href && catalogTitles.has(href) && description, `Use a catalog work and explain the link on ${path}`);
    assert.equal(name, catalogTitles.get(href), `Show the published title on ${path}`);
    return { "@type": "ListItem", position: index + 1, name, description, url: new URL(href, siteUrl).href };
  });
  const links = steps.map(step => step.url);
  assert(question && links.length >= 2 && new Set(links).size === links.length, `Provide a connected sequence on ${path}`);
  const pages = schemaObjects(html).filter(item => ["WebPage", "ProfilePage"].includes(item["@type"]) && item.url === url);
  assert.equal(pages.length, 1, `One guide page schema on ${path}`);
  const page = pages[0];
  if (path === "/about/") {
    assert.equal(page["@type"], "ProfilePage");
    assert.equal(page["@id"], url + "#profile");
    assert.equal(page.mainEntity?.["@type"], "Person");
    assert.equal(page.mainEntity?.["@id"], siteUrl + "/#person");
    assert.equal(page.mainEntity?.name, "Darren Dang");
  } else {
    assert.equal(page["@id"], url);
  }
  assert.equal(page.mentions?.["@id"], url + "#reading-map");
  assert.equal(page.mentions?.name, question);
  assert.deepEqual(page.mentions?.itemListElement, steps);
  assert.deepEqual(page.relatedLink, links);
  const theme = takeaway.match(/<a\b[^>]*href="\/writing\/#([^"]+)"/)?.[1];
  assert(themeIds.has(theme) && /<p>[^<]+<\/p>/.test(takeaway), `Connect a closing thought to an existing theme on ${path}`);
}
const exportFiles = new Set(await readdir("out", { recursive: true }));
for (const file of retired) assert(!exportFiles.has(file), `Retired reader-input surface: ${file}`);
for (const file of exportFiles) {
  if (!file.endsWith(".html") || file.startsWith("review/")) continue;
  const html = await readFile(`out/${file}`, "utf8");
  // A newly published work should be discoverable even if nobody remembers to feature it.
  if (/^(?:(?:books|papers|letters|ideas)\/.+|the-way-forward(?:\/.+)?)\/index\.html$/.test(file)
    && !meta(html, "robots").includes("noindex")) {
    const path = "/" + file.slice(0, -"index.html".length);
    assert(libraryLinks.has(path), `Add this released work to the writing catalog: ${path}`);
    assert(themesByWork.has(path), `Place this released work in a Writing theme: ${path}`);
    const closing = html.match(/<aside\b[^>]*\bdata-writing-close[^>]*>([\s\S]*?)<\/aside>/)?.[1];
    assert(closing, `Give readers a way back to the theme from ${path}`);
    assert(fragmentTargets.get(path).has("connected-reading"), `Expose a shareable closing on ${path}`);
    assert(closing.includes("Connected Reading"), `Use the shared Connected Reading label on ${path}`);
    assert.equal([...html.matchAll(/<aside\b[^>]*\bdata-writing-close[^>]*>/g)].length, 1, `One primary reading invitation on ${path}`);
    const titleLinks = [...closing.matchAll(/<a\b([^>]*\bdata-next-title[^>]*)>([^<]+)<\/a>/g)];
    assert.equal(titleLinks.length, 1, `One direct next work in static HTML: ${path}`);
    const [, titleTag, title] = titleLinks[0];
    const next = attribute(titleTag, "href");
    assert(next !== path && themesByWork.has(next), `Choose another catalog work from ${path}`);
    assert.equal(decodeHtml(title), catalogTitles.get(next), `Show the destination's title on ${path}`);
    const bridge = closing.match(/<p\b[^>]*\bdata-reading-connection[^>]*>([^<]+)<\/p>/)?.[1];
    assert(bridge?.trim(), `Explain the connection from ${path} to ${next}`);
    const metadata = schemaObjects(html).filter(item => item["@type"] === "WebPage" && item["@id"] === siteUrl + path);
    assert.equal(metadata.length, 1, `Describe the canonical page for ${path}`);
    assert.equal(metadata[0].relatedLink, siteUrl + next, `Structured and visible related work must match on ${path}`);
    const trails = closing.match(/<div\b[^>]*\bdata-theme-links[^>]*>([\s\S]*?)<\/div>/)?.[1];
    assert(trails, `Give the reader a return to a theme on ${path}`);
    const returnLinks = new Set([...trails.matchAll(/<a\b[^>]*>/g)].map(([tag]) => attribute(tag, "href")));
    assert.deepEqual(returnLinks, themesByWork.get(path), `The closing should link to this work's actual themes: ${path}`);
    assert(indexedUrls.has(new URL(path, siteUrl).href), `Missing from the public sitemap: ${path}`);
  }
  for (const [tag] of html.matchAll(/<(?:a|form)\b[^>]*>/gi)) {
    const url = new URL(attribute(tag, "href") || attribute(tag, "action") || "#", `${siteUrl}/${file}`);
    if (url.origin === siteUrl) {
      assert(!/^\/(?:contribute|share|shared-wisdom|review)(?:\/|$)/.test(url.pathname),
        `Public link to closed reader input or private review from ${file}: ${url.pathname}`);
    }
  }
}
// Phase 10C: keep Ideas readable and grounded in an existing public work.
for (const path of libraryLinks) {
  if (typeof path !== "string" || !path.startsWith("/ideas/") || path === "/ideas/") continue;
  const html = await readFile("out" + path + "index.html", "utf8");
  const article = html.match(/<article\b[^>]*\bdata-idea-reading[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert(article, "Use the narrative Idea layout: " + path);
  const source = article.match(/<a\b[^>]*\bdata-idea-source[^>]*>/)?.[0];
  assert(source && libraryLinks.has(attribute(source, "href")), "Link a published catalog example: " + path);
  assert(!/<(?:h2|div)\b[^>]*class="[^"]*(?:principle-grid|theme-grid|map-sequence)/.test(article), "Do not duplicate a framework grid in the Idea reading: " + path);
}
// Phase 10D: preserve authored excerpts while letting their final lines stand.
const excerptPaths = [
  "/books/for-those-who-come-after-us/prologue/",
  "/books/for-those-who-come-after-us/connect-the-dots/",
  "/books/for-those-who-come-after-us/integrity-when-it-costs-something/",
  "/books/for-those-who-come-after-us/chapter-29-excerpt/",
  "/books/wisdom-has-no-rank/prologue-excerpt/",
  "/books/wisdom-has-no-rank/person-i-developed/",
  "/books/wisdom-has-no-rank/the-word-english-could-not-hold/",
  "/books/dots/the-idea-that-did-not-belong/",
  "/books/dots/who-has-no-choice-but-to-be-good-at-this/",
  "/books/dots/what-did-reality-actually-say/",
  "/the-way-forward/prologue/",
];
for (const path of excerptPaths) {
  const html = await readFile("out" + path + "index.html", "utf8");
  assert.equal([...html.matchAll(/<article\b[^>]*\bdata-book-excerpt[^>]*>/g)].length, 1, "Keep one authored excerpt: " + path);
  const closing = html.match(/<aside\b[^>]*\bdata-writing-close[^>]*>([\s\S]*?)<\/aside>/)?.[1];
  assert(closing && !/<p\b[^>]*class="[^"]*thought[^"]*"/.test(closing), "Do not append an editorial moral to an excerpt: " + path);
}
for (const [path, label] of [
  ["/books/wisdom-has-no-rank/", "Explore the six parts of the book"],
  ["/books/the-making-of-the-way/", "See how the work grew"],
  ["/the-way-forward/", "Explore the learning cycle"],
]) {
  const html = await readFile("out" + path + "index.html", "utf8");
  assert(html.includes("data-book-optional") && html.includes(label), "Retain optional book detail: " + path);
}
for (const path of ["/books/for-those-who-come-after-us/chapter-29-excerpt/", "/books/dots/the-idea-that-did-not-belong/"]) {
  const html = await readFile("out" + path + "index.html", "utf8");
  assert(html.includes("data-excerpt-source-note"), "Retain the necessary editorial source note: " + path);
}
assert(responsive > 0, "Responsive photo candidates must be exported.");
// All five book detail pages use a shared cover layout. The image files are the governed
// display assets; do not give one book a fixed thumbnail or a misleading srcset.
const developmentCovers = [
  ["/books/for-those-who-come-after-us/", "/images/for-those-who-come-after-us-front-book-v3.webp", 360, 576],
  ["/books/wisdom-has-no-rank/", "/images/wisdom-has-no-rank-cover.webp"],
  ["/books/dots/", "/images/dots-cover.webp"],
  ["/books/the-making-of-the-way/", "/images/the-making-of-the-way-display.webp"],
  ["/the-way-forward/", "/images/the-way-forward-display.webp"],
];
for (const [path, src, width = 480, height = 720] of developmentCovers) {
  const html = await readFile("out" + path + "index.html", "utf8");
  const covers = [...html.matchAll(/<img\b[^>]*>/g)].map(([tag]) => tag)
    .filter(tag => attribute(tag, "class").split(/\s+/).includes("development-cover"));
  assert.equal(covers.length, 1, "One full-size hero cover: " + path);
  const [cover] = covers;
  assert.equal(attribute(cover, "src"), src, "Keep the approved display asset: " + path);
  assert.equal(attribute(cover, "width"), String(width), "Approved cover geometry: " + path);
  assert.equal(attribute(cover, "height"), String(height), "Approved cover geometry: " + path);
  assert(!attribute(cover, "srcSet"), "No duplicate-width srcset for an unchanged cover: " + path);
  assert(attribute(cover, "alt"), "Cover alternative text: " + path);
  await access("out" + src);
}
// The collection shelf must also use the exact cover assets without a density-corrected
// srcset of duplicate URLs. Explicit CSS sizes preserve their natural aspect ratios.
const shelfHtml = await readFile("out/books/index.html", "utf8");
const shelfCovers = [...shelfHtml.matchAll(/<img\b[^>]*\bdata-shelf-cover[^>]*>/g)].map(([tag]) => tag);
assert.equal(shelfCovers.length, 5, "Keep five covers on the Books shelf");
assert.deepEqual(shelfCovers.map(tag => attribute(tag, "src")), developmentCovers.map(([, src]) => src),
  "Use the same approved front-cover delivery images on the shelf and detail pages");
for (const tag of shelfCovers) {
  assert(!/\bsrcset\s*=/i.test(tag), "Never generate duplicate responsive candidates for a fixed cover asset");
  assert(attribute(tag, "alt"), "Keep meaningful cover alternative text");
}
// Keep exact public cover identity bytes across layout-only edits.
for (const [asset, expected] of [
  ["for-those-who-come-after-us-front-book-v3.webp", "106b96a74945c729c9b5f4f94753261a6373b5e1"],
  ["wisdom-has-no-rank-cover.webp", "fa7916061ccc9bf470fa57f866e0fa5ae757194c"],
  ["dots-cover.webp", "22b9efc6d29fd1e19f6e319aea08589e515a0124"],
  ["the-making-of-the-way-cover.webp", "dbd11e61c516e3b73340eddf4e3fc7b82f9365f4"],
  ["the-way-forward.webp", "d9bbb7da7321ea576d7c9b584fa2454bc4e247fa"],
]) {
  const bytes = await readFile("out/images/" + asset);
  const actual = createHash("sha1").update("blob " + bytes.length + "\0").update(bytes).digest("hex");
  assert.equal(actual, expected, "Preserve exact locked public cover: " + asset);
}
const coverLayout = await readFile("app/trilogy.css", "utf8");
assert(/\.development-cover\{[^}]*width:min\(100%,466px\);height:auto/.test(coverLayout),
  "Use a common responsive desktop cover width and preserve aspect ratio.");
assert(/\.development-cover\{width:min\(100%,400px\)\}/.test(coverLayout),
  "Use a common responsive mobile cover width.");

const music = await readFile("out/the-way/music/index.html", "utf8");
const familySong = music.match(/<section\b[^>]*id="nathans-song"[^>]*>([\s\S]*?)<\/section>/)?.[1];
assert(familySong?.includes('src="/audio/Song-The-Way-You-See-Nathan.mp3"'), "Nathan's approved song must remain reachable in its separate family section.");
assert(!/\bauto[Pp]lay\b/.test(familySong), "Nathan's song must never autoplay.");
// Phase 10E: protect authored endings, media identity and reader-directed access.
for (const [slug, tracks, lyricIds] of [
  ["bo-oi", ["/audio/Song-bo-oi.mp3", "/audio/Song-my-father-english.mp3"], ["bo-oi-lyrics", "i-miss-you-differently-now-lyrics"]],
  ["me-oi", ["/audio/Song-me-oi.mp3", "/audio/Song-Mom-English-sept-2026.mp3"], ["me-oi-lyrics", "mom-i-know-now-lyrics"]],
  ["the-way-was-us", ["/audio/Song-The-Way-Was-Us-v2-pop-opera.mp3", "/audio/Song-You-Are-My-Way1.mp3"], []],
  ["to-zachary-phi-tam", ["/audio/Song%20Phi%20Tam%20%28v%205%2C0%20v6%29.mp3"], ["lyrics"]],
  ["to-madison-the-light-you-bring", ["/audio/Song_Madison_The%20Light%20You%20Bring_Piano%20Soul.mp3","/audio/Song_Madison_The%20Light%20You%20Bring_R%26B.mp3","/audio/Song_Madison_The%20Light%20You%20Bring_Country.mp3"], ["lyrics"]],
  ["to-nathan-the-way-you-see", ["/audio/Song-The-Way-You-See-Nathan.mp3"], ["lyrics"]],
  ["the-watch-goes-on", ["/audio/Song-The-Watch-Goes-On-RADM-Nowakowski.mp3"], []],
]) {
  const html = (await readFile("out/letters/" + slug + "/index.html", "utf8")).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
  let last = -1;
  for (const track of tracks) {
    const index = main.indexOf('src="' + track + '"');
    assert(index > last, "Keep approved recordings and their order: " + slug);
    last = index;
    await access("out" + decodeURIComponent(track));
  }
  assert(!/<(?:audio|video)\b[^>]*\bautoplay\b/i.test(main), "Media must be reader-initiated: " + slug);
  for (const id of lyricIds) {
    const detail = [...main.matchAll(/<details\b[^>]*>/g)].map(x => x[0]).find(tag => attribute(tag, "id") === id);
    assert(detail && !/\sopen(?:\s|=|>)/.test(detail), "Keep independently expandable lyrics: " + slug + "#" + id);
  }
  if (slug === "bo-oi" || slug === "me-oi") {
    const jump = main.match(/<nav\b[^>]*\bdata-letter-jumps[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
    const expected = ["#letter", slug === "bo-oi" ? "#songs-for-bo" : "#songs-for-me", ...(slug === "me-oi" ? ["#mrs-everything"] : ["#hands-on-my-shoulders"]), "#original-letter", "#song-lyrics"];
    assert.deepEqual([...jump.matchAll(/<a\b[^>]*>/g)].map(x => attribute(x[0], "href")), expected, "Direct access to the full letter and its companions: " + slug);
    assert(main.includes("Provenance note:"), "Retain the historical source qualification: " + slug);
  }
  if (slug === "bo-oi") {
    const clipping = "/images/1990.6.12.LA%20Times_Bang_Graduation_2_of_3.webp";
    const sectionStart = main.indexOf('id="hands-on-my-shoulders"');
    const originalLetterStart = main.indexOf('id="original-letter"');
    assert(sectionStart > main.indexOf('id="letter"') && originalLetterStart > sectionStart, "Keep the 1990 tribute between the signed letter and the 2001 source letter");
    assert(sectionStart > main.indexOf("/images/bo-chair-khoa-iv-thu-duc.JPG"), "Retain the existing father photograph before the newspaper tribute");
    const archive = main.slice(sectionStart, originalLetterStart);
    assert(archive.includes('src="' + clipping + '"') && archive.includes('href="' + clipping + '"'), "Display the permitted father-son clipping and full-size reading link");
    assert(archive.includes("June 12, 1990") && archive.includes("Tony Marcano") && archive.includes("Kari Rene Hall"), "Preserve date, reporter and photographer attribution");
    assert(archive.includes('href="https://www.latimes.com/archives/la-xpm-1990-06-12-me-344-story.html"'), "Preserve the original publisher article link");
    const clippingBytes = await readFile("out" + decodeURIComponent(clipping));
    assert.equal(createHash("sha1").update("blob " + clippingBytes.length + "\0").update(clippingBytes).digest("hex"), "6b6853b9cc8d4c121d24f42a1e163400a3377585", "Preserve the exact author-uploaded clipping");
  }
  if (slug === "me-oi") {
    const clipping = "/images/1970.3.28.Le%20Thi%20Chat_Pleiku_Mrs.Everything.webp";
    const sectionStart = main.indexOf('id="mrs-everything"');
    const originalLetterStart = main.indexOf('id="original-letter"');
    assert(sectionStart > main.indexOf('id="letter"') && originalLetterStart > sectionStart, "Keep the 1970 tribute between the 2026 letter and the 2004 source letter");
    const archive = main.slice(sectionStart, originalLetterStart);
    assert(archive.includes('src="' + clipping + '"') && archive.includes('href="' + clipping + '"'), "Display the approved clipping and a full-size reading link");
    assert(archive.includes("March 28, 1970") && archive.includes("SP4 James Newton"), "Preserve the clipping date and attribution");
    const clippingBytes = await readFile("out" + decodeURIComponent(clipping));
    assert.equal(createHash("sha1").update("blob " + clippingBytes.length + "\0").update(clippingBytes).digest("hex"), "d1db079086077d8c2872e81fd824d513f947377a", "Preserve the exact author-uploaded newspaper image");
  }
  if (slug === "the-way-was-us") {
    assert(main.includes("This recording ends before the complete written outro.") && main.includes("Read the original lyrics") && main.includes("Read the pop-opera lyrics"), "Preserve both Chrystina arrangements and their independent lyrics");
  }
  if (slug === "the-watch-goes-on") assert(main.includes('src="/videos/The-Watch-Goes-On-RADM-Nowakowski-Web_24mb.mp4"'), "Keep the tribute video");
}
for (const slug of ["to-madison-the-light-you-bring", "to-zachary-phi-tam", "bo-oi", "me-oi", "bo-me", "the-way-was-us", "to-nathan-the-way-you-see", "the-watch-goes-on", "the-way-is-not-my-way", "know-where-you-came-from-then-keep-going", "why-these-letters"]) {
  const html = await readFile("out/letters/" + slug + "/index.html", "utf8");
  const closing = html.match(/<aside\b[^>]*\bdata-writing-close[^>]*>([\s\S]*?)<\/aside>/)?.[1];
  assert(closing && !/<p\b[^>]*class="[^"]*thought[^"]*"/.test(closing), "Let the letter's ending stand: " + slug);
}
const musicMain = music.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
assert(!/<audio\b[^>]*\bautoplay\b/i.test(musicMain), "No music autoplay");
const songs = [...musicMain.matchAll(/<article\b[^>]*class="culture-song"[^>]*>/g)].map(x => x[0]);
assert.equal(songs.length, 11, "Preserve the eleven original cultural expressions");
const languageNav = musicMain.match(/<nav\b[^>]*class="music-language-strip"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
assert.deepEqual([...languageNav.matchAll(/<a\b[^>]*>/g)].map(x => attribute(x[0], "href")), songs.map(tag => "#" + attribute(tag, "id")), "Every original song is reachable by language");
assert.equal([...musicMain.matchAll(/<section\b[^>]*class="section music-movement"[^>]*>/g)].length, 4, "Retain the four approved musical movements");
assert.equal([...musicMain.matchAll(/<audio\b[^>]*>/g)].length, 14, "Retain origin, eleven cultural songs and both sons' songs");
const familyLinks = musicMain.match(/<nav\b[^>]*class="music-family-links"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
assert.deepEqual([...familyLinks.matchAll(/<a\b[^>]*>/g)].map(x => attribute(x[0], "href")), [
  "/letters/bo-oi/#songs-for-bo", "/letters/me-oi/#songs-for-me", "/letters/the-way-was-us/", "#zacharys-song", "#nathans-song", "/letters/to-madison-the-light-you-bring/#madisons-song", "/letters/the-watch-goes-on/"
], "Connect the personal music to its approved letters without duplicating players");
for (const tag of [...musicMain.matchAll(/<details\b[^>]*\bdata-music-context[^>]*>/g)].map(x => x[0])) assert(!/\sopen(?:\s|=|>)/.test(tag), "Background reading stays optional");
const recording = await readFile("out/audio/Song-The-Way-You-See-Nathan.mp3");
assert.equal(createHash("sha256").update(recording).digest("hex"), "7a53324183a6b5e42df7d5950f47ec980bbe85b0aecc6ccd8a2ba52944ae625d", "Publish only the exact selected Nathan recording.");
const nathan = await readFile("out/letters/to-nathan-the-way-you-see/index.html", "utf8");
assert(nathan.includes("November 2026"), "Nathan letter must show month and year.");
assert(!/November\s+(?:[1-9]|[12][0-9]|3[01])\b/.test(nathan), "Nathan letter must not reveal an exact birthday.");
assert(nathan.includes('src="/audio/Song-The-Way-You-See-Nathan.mp3"'), "Use the exact approved recording on the Nathan letter page.");
assert(!/<audio\b[^>]*\bautoplay\b/i.test(nathan), "Nathan letter song must not autoplay.");
assert(nathan.includes("Read the original written lyrics") && nathan.includes("words and phrasing may differ"), "Distinguish original written lyrics from later selected performance.");
assert(nathan.includes("You do not need to become a version of anyone else."), "Preserve the approved letter's central thought.");
const nathanSource = await readFile("app/letters/to-nathan-the-way-you-see/page.tsx", "utf8");
assert(!nathanSource.includes("\u2014"), "Avoid em dash punctuation in Darren's new letter and lyrics source.");
console.log(`SEO export passed: ${manifest.pages.length} public pages, unique metadata, correct sharing URLs/images, article/breadcrumb schemas, protected routes and ${responsive} responsive image instances.`);

// Phase 9: text-redundant visuals and honest discovery are present in static HTML.
const editorialWriting = await readFile("out/writing/index.html", "utf8");
assert(editorialWriting.includes('id="recent-writing"'), "Provide a recent writing entry point");
assert(editorialWriting.includes('id="sort"'), "Provide a chronological catalog option");
assert(/<svg\b[^>]*aria-hidden="true"[^>]*focusable="false"/.test(editorialWriting), "Editorial icons must be hidden from assistive technology; adjacent text gives meaning");
const editorialBookThree = await readFile("out/books/dots/index.html", "utf8");
const editorialBookThreeMain = editorialBookThree.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
assert(!/v6\.5\.5 R2 print candidate|KDP Previewer|Gold Master approval/.test(editorialBookThreeMain), "Keep internal production terminology off Book 3");
const editorialBookOne = await readFile("out/books/for-those-who-come-after-us/index.html", "utf8");
assert(!/<img\b[^>]*src="[^"]*for-those-who-come-after-us-back\.webp"/.test(editorialBookOne), "Use only the front cover on Book 1");

// Phase 10B: do not reintroduce the retired recommendation and lesson blocks.
for (const { url } of manifest.pages) {
  const path = new URL(url).pathname;
  const html = await readFile('out' + path + 'index.html', 'utf8');
  const main = (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  assert(!/\bid="(?:connected-dots-title|for-your-way-title)"|>Follow this dot\s*→|an artifact inside a wider graph/i.test(main), 'Retired recommendation/instruction block: ' + path);
}

// Optional references should neither compete with nor repeat the one primary suggestion.
for (const { url } of manifest.pages) {
  const path = new URL(url).pathname;
  const html = (await readFile('out' + path + 'index.html', 'utf8'))
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const primary = [...html.matchAll(/<a\b[^>]*\bdata-next-title[^>]*>/g)];
  const further = [...html.matchAll(/<details\b[^>]*\bdata-further-reading[^>]*>([\s\S]*?)<\/details>/g)];
  assert(further.length <= 1, 'One optional further-reading disclosure: ' + path);
  if (primary.length) {
    assert.equal(primary.length, 1, 'Exactly one statically rendered primary invitation: ' + path);
    const primaryHref = attribute(primary[0][0], 'href');
    for (const [, body] of further) {
      const links = [...body.matchAll(/<a\b[^>]*>/g)].map(([tag]) => attribute(tag, 'href'));
      assert(!links.includes(primaryHref), 'Do not repeat the primary connection: ' + path);
      assert(!links.includes(path), 'Do not recommend the current page: ' + path);
      assert.equal(new Set(links).size, links.length, 'Unique optional references: ' + path);
    }
  }
}

// Phase 10F: make professional evidence and long-paper entry points reachable.
for (const path of ["/papers/building-agency-before-agents/", "/papers/staying-in-sync/", "/papers/building-human-capacity/"]) {
  const html = await readFile("out" + path + "index.html", "utf8");
  assert(html.includes('href="#executive-summary"') && html.includes('href="#paper-contents"'), "Provide a direct executive-summary and contents link: " + path);
  assert(html.includes('id="executive-summary"') && html.includes('id="paper-contents"'), "Keep the paper's entry points reachable: " + path);
}
const professionalPapers = await readFile("out/papers/index.html", "utf8");
assert(professionalPapers.includes('href="#short-essays"') && professionalPapers.includes('id="short-essays"'), "Offer direct access to shorter essays");
const professionalAbout = await readFile("out/about/index.html", "utf8");
assert(professionalAbout.includes("https://www.ocers.org/post/darren-dang") && professionalAbout.includes('id="professional-background"'), "Keep independently sourced professional biography visible");
const professionalSpeaking = await readFile("out/speaking/index.html", "utf8");
assert(professionalSpeaking.includes("https://www.ncpers.org/events/from-experimentation-to-enterprise-building-an-ai-strategy-for-public-pension-systems") && professionalSpeaking.includes("https://resultant.com/podcasts/how-orange-county-courts-data-modernization-became-a-benchmark-of-judicial-innovation/"), "Keep organizer and recorded interview links");
const appliedBoardPaper = await readFile("out/papers/from-ai-experiments-to-institutional-capability/index.html", "utf8");
for (const id of ["paper-summary", "board-discussion", "paper-references"]) assert(appliedBoardPaper.includes('href="#' + id + '"') && appliedBoardPaper.includes('id="' + id + '"'), "Keep direct board-paper access: " + id);
assert(appliedBoardPaper.includes("September 2026 revision") && appliedBoardPaper.includes("do not necessarily represent the official position of OCERS"), "Preserve revision precision and institutional independence");

// Phase 10G: direct discovery, exact public dates and unchanged privacy boundaries.
const writingDiscovery = await readFile("out/writing/index.html", "utf8");
assert(writingDiscovery.includes('href="#recent-writing"') && writingDiscovery.includes('id="recent-writing"'), "Recent writing is reachable from the Writing page shortcuts");
for (const [path, day] of [["/letters/the-way-is-not-my-way/", "2026-10-14"], ["/letters/know-where-you-came-from-then-keep-going/", "2026-11-12"]]) {
  const html = await readFile("out" + path + "index.html", "utf8");
  assert(schemaObjects(html).some(item => item["@type"] === "Article" && item.datePublished === day), "Catalog date matches the letter's public article date: " + path);
  assert(writingDiscovery.includes('dateTime="' + day + '"') || writingDiscovery.includes('datetime="' + day + '"'), "Expose the supported date in the writing catalog: " + path);
}
for (const slug of ["leadership", "personal-discovery"]) {
  const html = await readFile("out/reading-paths/" + slug + "/index.html", "utf8");
  assert(html.includes("Three suggested readings") && html.includes("min read"), "Preserve optional reading paths and provide known reading estimates");
}
const privacyDiscovery = await readFile("out/privacy/index.html", "utf8");
assert(privacyDiscovery.includes("Public reader submissions and feedback are currently closed") && privacyDiscovery.includes("GitHub Pages") && privacyDiscovery.includes("in your browser"), "Explain current public browsing separately from former intake");

// Phase 10H: repair literal Markdown emphasis without changing the authored words.
const excerptEmphasis = await readFile("out/books/wisdom-has-no-rank/person-i-developed/index.html","utf8");
assert(excerptEmphasis.includes("<strong>Chris showed me that my history with a person was not the same thing as that person’s ceiling.</strong>"), "Render approved excerpt emphasis as typography, not Markdown delimiters");

// 10H reader-access refinement: keep the default invitations and bookmarks stable.
for (const [from,to,optional] of [
  ["/letters/bo-oi/","/letters/me-oi/","/papers/building-human-capacity/"],
  ["/letters/the-way-is-not-my-way/","/letters/know-where-you-came-from-then-keep-going/","/ideas/leadership-is-not-indispensability/"],
]) {
  const html=await readFile("out"+from+"index.html","utf8");
  const close=html.match(/<aside\b[^>]*\bdata-writing-close[^>]*>([\s\S]*?)<\/aside>/)?.[1]??"";
  const primary=close.match(/<a\b[^>]*\bdata-next-title[^>]*>/)?.[0]??"";
  assert.equal(attribute(primary,"href"),to,"Natural family continuation: "+from);
  const related=html.match(/<details\b[^>]*\bdata-further-reading[^>]*>([\s\S]*?)<\/details>/)?.[1]??"";
  assert(related.includes('href="'+optional+'"'),"Keep the original cross-domain connection optional: "+from);
}

// 10H.4: source-backed public professional history, without implying sponsorship.
const speakingRefresh = await readFile("out/speaking/index.html", "utf8");
for (const text of ["December 3, 2026", "September 24, 2026", "September 2, 2026", "https://www.ncpers.org/2026-public-pension-hr-summit", "https://www.calstrs.com/files/ff4a69492/TRB%2B2026-09%2BItem%2B11.00.pdf", "The published program lists this session", "do not necessarily represent OCERS"]) assert(speakingRefresh.includes(text), "Preserve evidence-qualified speaking history: " + text);
const aboutRefresh = await readFile("out/about/index.html", "utf8");
assert(aboutRefresh.includes("2024 conversation about court modernization") && aboutRefresh.includes("Official OCERS biography"), "Keep the concrete professional example connected to public evidence");


// Preserve the approved public adaptation and its month-only privacy boundary.
const zachary = await readFile("out/letters/to-zachary-phi-tam/index.html","utf8");
const zacharyArticle = zachary.match(/<article\b[^>]*\bdata-zachary-letter[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? "";
assert(zacharyArticle.includes("We gave you a name.") && zacharyArticle.includes("You are giving it a life."), "Retain the letter's central thought");
assert(zachary.includes("December 2026") && !/December\s+(?:[1-9]|[12][0-9]|3[01])\b/.test(zachary), "Show month and year only");
assert(!/\b(?:19|20)\d{2}-12-\d{2}\b/.test(zachary), "Do not expose a full calendar date on the family letter");
assert(zacharyArticle.includes('src="/images/2003-me-and-baby-phi-tam.webp"'), "Reuse the approved public grandmother photograph");
assert(zacharyArticle.includes('src="/images/2026.5.20.zack_usna_graduation.webp"') && zacharyArticle.includes('alt="Zachary in his Naval Academy dress whites with his family at graduation."'), "Include the approved graduation photograph after the graduation passage");
assert(zacharyArticle.indexOf("Watching you graduate from the United States Naval Academy") < zacharyArticle.indexOf('src="/images/2026.5.20.zack_usna_graduation.webp"'), "Place the graduation photograph with the graduation reflection");
assert(zachary.includes('src="/audio/Song%20Phi%20Tam%20%28v%205%2C0%20v6%29.mp3"') && !/<audio\b[^>]*\bautoplay\b/i.test(zachary), "Use Darren's original uploaded audio with user-initiated playback");
assert(zachary.includes("Read the approved written lyrics") && zachary.includes("words and phrasing may differ"), "Separate approved written lyrics from a verified performance transcript");
const phiTamBytes=await readFile("out/audio/Song Phi Tam (v 5,0 v6).mp3");
const phiTamBlobHeader=Buffer.concat([Buffer.from(`blob ${phiTamBytes.length}`),Buffer.from([0])]);
const phiTamBlobSha1=createHash("sha1").update(phiTamBlobHeader).update(phiTamBytes).digest("hex");
assert.equal(phiTamBytes.length,9348686,"Preserve the exact original uploaded MP3 size");
assert.equal(phiTamBlobSha1,"89db15d1ed8f27820bfb16e2064099e34c4b56a4","Preserve the exact original uploaded MP3 fingerprint");
// The companion component is a nested section; the outer section also contains
// the letter link. Bound this check by the following sibling, not its first closing tag.
const zacharyMusicStart = musicMain.search(/<section\b[^>]*id="zacharys-song"[^>]*>/);
const nathanMusicStart = musicMain.search(/<section\b[^>]*id="nathans-song"[^>]*>/);
assert(zacharyMusicStart >= 0 && nathanMusicStart > zacharyMusicStart, "Keep both family song sections in their approved order");
const zacharyMusic = musicMain.slice(zacharyMusicStart,nathanMusicStart);
assert(zacharyMusic.includes('src="/audio/Song%20Phi%20Tam%20%28v%205%2C0%20v6%29.mp3"') && zacharyMusic.includes('href="/letters/to-zachary-phi-tam/"'), "Connect the same selected audio to the existing family music collection");
assert(!/data-writing-close[^>]*>[\s\S]*?<p\b[^>]*class="[^"]*thought[^"]*"/.test(zachary), "No appended editorial moral");
assert(libraryLinks.has("/letters/to-zachary-phi-tam/"), "Add the public letter to the common catalog");

// Madison's approved birthday tribute: exact media, reader-initiated player, signed letter, shared lyrics and disclosure boundary.
const madison = (await readFile("out/letters/to-madison-the-light-you-bring/index.html", "utf8")).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
assert(madison.includes('src="/videos/The%20Light%20You%20Bring_Madison_Github.mp4"') && /<video\b[^>]*\bcontrols\b/.test(madison), "Display Madison's exact slideshow with controls");
assert(madison.indexOf('src="/videos/The%20Light%20You%20Bring_Madison_Github.mp4"') < madison.indexOf('data-madison-letter'), "Video precedes the birthday letter");
assert.equal([...madison.matchAll(/<audio\b[^>]*\bcontrols\b/g)].length, 3, "Exactly three independent audio players");
assert(!/<(?:audio|video)\b[^>]*\bautoplay\b/i.test(madison), "No autoplay");
assert(madison.includes("Mom and Dad") && madison.includes("May the light you bring into the world always find its way back to you."), "Preserve approved joint closing");
assert(madison.includes("December 2026") && !/December\s+(?:[1-9]|[12][0-9]|3[01])\b/.test(madison), "Month-only public date");
assert(madison.includes("Read the approved written lyrics") && madison.includes("words and phrasing may differ"), "One shared written-lyrics disclosure");
assert(libraryLinks.has("/letters/to-madison-the-light-you-bring/"), "Add Madison to the catalog");
for (const asset of [
  {
    "path": "public/audio/Song_Madison_The Light You Bring_Piano Soul.mp3",
    "sha": "59dc5112ff66712e6c9b0af1b75c3d90069ef927",
    "size": 5586037
  },
  {
    "path": "public/audio/Song_Madison_The Light You Bring_R&B.mp3",
    "sha": "12bb439a279644f439508551a010830bf07b5105",
    "size": 5374669
  },
  {
    "path": "public/audio/Song_Madison_The Light You Bring_Country.mp3",
    "sha": "a02fe3ed44c69bd7eb89376f2b5567c14f9356cf",
    "size": 5808115
  },
  {
    "path": "public/videos/The Light You Bring_Madison_Github.mp4",
    "sha": "909190169a05aa240d970e5d5c8931a3ef5a8bcd",
    "size": 23309256
  }
]) {
  const bytes = await readFile(asset.path.replace(/^public\//, "out/"));
  assert.equal(bytes.length, asset.size, "Approved media size: " + asset.path);
  assert.equal(createHash("sha1").update("blob " + bytes.length + "\0").update(bytes).digest("hex"), asset.sha, "Approved media fingerprint: " + asset.path);
}
