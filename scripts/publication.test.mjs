import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { auditPublication, resolveInternalTarget } from "./publication-checks.mjs";

const site = "https://darrendang.com";
test("Resolve canonical paths, relative URLs, query links, and local assets", () => {
  const files = new Set(["index.html", "writing/index.html", "writing/theme/index.html", "docs/paper.pdf"]);
  assert.equal(resolveInternalTarget("/writing/theme/?path=leadership#reading-map", site, files).file, "writing/theme/index.html");
  assert.equal(resolveInternalTarget("#takeaway", site + "/writing/", files).file, "writing/index.html");
  assert.equal(resolveInternalTarget("../docs/paper.pdf#page=3", site + "/writing/", files).file, "docs/paper.pdf");
  assert.equal(resolveInternalTarget("/writing", site, files).file, "writing/index.html");
  assert.equal(resolveInternalTarget("https://example.org/missing", site, files).external, true);
  assert.equal(resolveInternalTarget("/missing/", site, files).error, "missing exported destination");
  assert.equal(resolveInternalTarget("/%ZZ", site, files).error, "invalid URL encoding");
});

test("Publication audit catches omitted pages, broken links, missing media and bookmarks", async () => {
  const root = await mkdtemp(join(tmpdir(), "public-export-"));
  async function put(file, content) {
    await mkdir(join(root, file, ".."), { recursive: true });
    await writeFile(join(root, file), content);
  }
  const page = (path, html) => '<link rel="canonical" href="' + site + path + '"/><main>' + html + "</main>";
  try {
    await put("index.html", page("/", '<a href="/writing/#theme">Read</a><img src="/images/cover.webp" alt="Cover"><script>const ignored = \'<a href="/not-real/">\'</script>'));
    await put("writing/index.html", page("/writing/", '<h2 id="theme">Theme</h2><details><a href="/#top">Home</a></details>'));
    await put("images/cover.webp", "fixture");
    const pages = ["/", "/writing/"].map(path => ({ url: site + path, hash: "a".repeat(64) }));
    await put("search-manifest.json", JSON.stringify({ version: 1, pages }));
    await put("sitemap.xml", "<urlset>" + pages.map(p => "<url><loc>" + p.url + "</loc></url>").join("") + "</urlset>");
    const pass = await auditPublication(root);
    assert.deepEqual(pass.problems, []);
    assert.equal(pass.pageCount, 2);
    await put("orphan/index.html", page("/orphan/", "<p>Unlisted</p>"));
    await put("writing/index.html", page("/writing/", '<h2 id="other">Theme</h2><a href="/missing/">Broken</a><audio src="/missing.mp3"></audio>'));
    const fail = await auditPublication(root);
    assert(fail.problems.some(p => p.includes("Indexable page missing from sitemap")));
    assert(fail.problems.some(p => p.includes("fragment not found")));
    assert(fail.problems.some(p => p.includes("/missing/") && p.includes("missing exported destination")));
    assert(fail.problems.some(p => p.includes("/missing.mp3") && p.includes("missing exported destination")));
  } finally { await rm(root, { recursive: true, force: true }); }
});
