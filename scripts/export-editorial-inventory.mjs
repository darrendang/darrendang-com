import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { siteUrl, attribute, validateManifest } from "./search-utils.mjs";

const manifest = validateManifest(JSON.parse(await readFile("out/search-manifest.json","utf8")));
assert(manifest, "Valid public manifest required");
const baseline = await readFile("docs/EDITORIAL_CONSOLIDATION_INVENTORY.md","utf8");
const inventoryPaths = [...baseline.matchAll(/^\| \x60(\/[^|\x60]*)\x60 \| (?:Keep|Refine|Consolidate|Protect) \|/gm)].map(m=>m[1]);
assert.equal(inventoryPaths.length, 69, "One dated disposition for each baseline route");
assert.equal(new Set(inventoryPaths).size, inventoryPaths.length, "No duplicate dispositions");
const pages = new Set(manifest.pages.map(p=>new URL(p.url).pathname));
for (const path of inventoryPaths) assert(pages.has(path), "Unreviewed baseline route disappearance: " + path);
const records = [];
const assets = new Map();
for (const {url} of manifest.pages) {
  const path = new URL(url).pathname;
  const html = (await readFile("out" + path + "index.html","utf8"))
    .replace(/<!--[\s\S]*?-->/g,"").replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,"");
  const media = new Set();
  function add(raw) {
    if (!raw) return;
    let u; try {u=new URL(raw,url);} catch{return;}
    if(u.origin!==siteUrl)return;
    media.add(u.pathname);
    if(!assets.has(u.pathname)) assets.set(u.pathname,new Set());
    assets.get(u.pathname).add(path);
  }
  for (const [tag] of html.matchAll(/<(img|audio|video|source|track|a)\b[^>]*>/gi)) {
    if (/^<a\b/i.test(tag)) {
      const href=attribute(tag,"href");
      if(/\.(?:pdf|mp3|mp4|webp|png|jpg|jpeg|svg)(?:[?#]|$)/i.test(href)) add(href);
    } else {
      add(attribute(tag,"src")); add(attribute(tag,"poster"));
      for(const value of attribute(tag,"srcSet").split(",")) add(value.trim().split(/\s+/)[0]);
    }
  }
  records.push({path, localMedia:[...media].sort(), legacyConnectedDots:html.includes('id="connected-dots-title"'),
    legacyReflection:html.includes('id="for-your-way-title"'),
    primaryConnectedReading:/\bdata-writing-close\b/.test(html),
    optionalRelatedReading:html.includes("More related reading")});
}
const output={baselineRevision:"08530e173703f5a3d9263af7168a84e2330ee053",exportRevision:manifest.revision,
  publicPages:records.length,baselineDispositions:inventoryPaths.length,pages:records,
  localMedia:[...assets].sort(([a],[b])=>a.localeCompare(b)).map(([asset,refs])=>({asset,pages:[...refs].sort()}))};
await writeFile(process.argv[2]??"editorial-inventory.json",JSON.stringify(output,null,2)+"\n");
console.log("Editorial inventory: "+records.length+" pages, "+inventoryPaths.length+" baseline dispositions, "+assets.size+" distinct local media paths, "+records.filter(p=>p.legacyConnectedDots).length+" legacy Connected Dots pages.");
