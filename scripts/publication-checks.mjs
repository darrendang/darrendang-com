import { readFile, readdir } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { siteUrl, attribute, meta, canonicalUrl, validateManifest } from "./search-utils.mjs";

// Static HTML only. Ignore scripts/styles/comments, but retain noscript content,
// closed disclosure panels, and ordinary links usable without JavaScript.
function markup(html) {
  return html.replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
}

function attrs(tag, names) {
  return names.map(name => [name, attribute(tag, name)]).filter(([, value]) => value);
}

function ids(html) {
  return new Set([...markup(html).matchAll(/<[a-z][^>]*>/gi)].flatMap(([tag]) => {
    const id = tag.match(/\sid=["']([^"']+)["']/i);
    const name = /^<a\b/i.test(tag) && tag.match(/\sname=["']([^"']+)["']/i);
    return [id && attribute(tag, "id"), name && attribute(tag, "name")].filter(Boolean);
  }));
}

export function resolveInternalTarget(raw, base, files) {
  let url;
  try { url = new URL(raw, base); }
  catch { return { error: "invalid URL" }; }
  if (url.origin !== siteUrl) return { external: true };
  let relative;
  try { relative = decodeURIComponent(url.pathname).replace(/^\/+/, ""); }
  catch { return { error: "invalid URL encoding" }; }
  if (relative.includes("\\") || relative.split("/").includes("..")) return { error: "unsafe path" };
  const stem = relative.replace(/\/+$/, "");
  const choices = relative.endsWith("/") || !relative
    ? [stem ? stem + "/index.html" : "index.html"]
    : [relative, stem + "/index.html"];
  const file = choices.find(candidate => files.has(candidate));
  if (!file) return { error: "missing exported destination", url: url.href };
  let fragment;
  try { fragment = decodeURIComponent(url.hash.slice(1).split(":~:text=")[0]); }
  catch { return { error: "invalid fragment encoding", url: url.href }; }
  return { file, fragment, url: url.href };
}

export async function auditPublication(root) {
  const files = new Set((await readdir(root, { recursive: true, withFileTypes: true }))
    .filter(entry => entry.isFile()).map(entry =>
      join(entry.parentPath.slice(root.length), entry.name).replace(/^[/\\]+/, "").replaceAll("\\", "/")));
  const manifest = validateManifest(JSON.parse(await readFile(join(root, "search-manifest.json"), "utf8")));
  if (!manifest) throw new Error("Invalid public search manifest.");
  const problems = [];
  const pages = new Map();
  const anchors = new Map();
  const registered = new Set(manifest.pages.map(page => page.url));
  let pageCount = 0, references = 0, fragmentCount = 0, mediaCount = 0;
  if (registered.size !== manifest.pages.length) problems.push("Duplicate canonical URLs in search manifest.");

  const sitemap = await readFile(join(root, "sitemap.xml"), "utf8");
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  if (new Set(sitemapUrls).size !== sitemapUrls.length) problems.push("Duplicate URLs in sitemap.");
  if (sitemapUrls.some(url => !registered.has(url)) || [...registered].some(url => !sitemapUrls.includes(url))) {
    problems.push("Sitemap and search manifest disagree.");
  }
  for (const file of files) {
    if (file !== "index.html" && !file.endsWith("/index.html")) continue;
    const html = await readFile(join(root, file), "utf8");
    const path = file === "index.html" ? "/" : "/" + file.slice(0, -"index.html".length);
    const canonical = canonicalUrl(html);
    // Only self-canonical indexable pages are required in the sitemap.
    if (canonical === siteUrl + path && !meta(html, "robots").includes("noindex")
        && !registered.has(canonical)) problems.push("Indexable page missing from sitemap: " + path);
  }

  async function readPage(file) {
    if (!pages.has(file)) pages.set(file, await readFile(join(root, file), "utf8"));
    return pages.get(file);
  }
  async function check(raw, base, label) {
    const target = resolveInternalTarget(raw, base, files);
    if (target.external) return;
    references++;
    if (target.error) {
      problems.push(base + " [" + label + "] " + raw + ": " + target.error);
      return;
    }
    if (target.fragment && target.file.endsWith(".html") && target.fragment.toLowerCase() !== "top") {
      fragmentCount++;
      if (!anchors.has(target.file)) anchors.set(target.file, ids(await readPage(target.file)));
      if (!anchors.get(target.file).has(target.fragment)) {
        problems.push(base + " [" + label + "] " + raw + ": fragment not found");
      }
    }
    if (label !== "link") mediaCount++;
  }

  for (const { url } of manifest.pages) {
    const target = resolveInternalTarget(url, siteUrl, files);
    if (target.error || target.external) { problems.push("Manifest page missing: " + url); continue; }
    pageCount++;
    const html = markup(await readPage(target.file));
    for (const [tag] of html.matchAll(/<(a|img|audio|video|source|track)\b[^>]*>/gi)) {
      const name = tag.match(/^<([a-z]+)/i)[1].toLowerCase();
      for (const [key, value] of attrs(tag, name === "a" ? ["href"] : ["src", "poster"])) {
        await check(value, url, name === "a" ? "link" : name + " " + key);
      }
    }
  }
  return { pageCount, references, fragmentCount, mediaCount, problems: [...new Set(problems)] };
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const result = await auditPublication(resolve(process.argv[2] ?? "out"));
  for (const problem of result.problems) console.error(problem);
  console.log("Publication audit: " + result.pageCount + " public pages, " + result.references +
    " local references, " + result.fragmentCount + " HTML bookmarks, " + result.mediaCount +
    " media references; " + result.problems.length + " findings.");
  if (result.problems.length) process.exitCode = 1;
}
