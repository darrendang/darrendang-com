import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join, extname } from "node:path";

// Only retire names with no live dependencies. A complete source scan also
// covers nonindexed private-route shells, not just the public sitemap.
const retired = [
  "generative-dialogue-thesis",
  "generative-dialogue-quote",
  "book2-trilogy-section",
  "book2-trilogy-flow",
  "book2-next-question",
  "map-sequence",
  "map-action",
  "map-not-script",
  "map-bridge-text",
  "idea-canonical-intro",
  "related-idea-links"
];
const extensions = new Set([".tsx",".ts",".jsx",".js",".mjs",".html",".css",".svg",".json"]);
const pattern = new RegExp("(^|[^a-zA-Z0-9_-])(" + retired.join("|") + ")(?=$|[^a-zA-Z0-9_-])","g");
async function scan(dir, failures) {
  for (const item of await readdir(dir,{withFileTypes:true})) {
    const path=join(dir,item.name);
    if(item.isDirectory()) await scan(path,failures);
    else if(item.isFile() && extensions.has(extname(item.name))) {
      const source=await readFile(path,"utf8");
      for(const match of source.matchAll(pattern)) failures.push(path+": "+match[2]);
      if(source.includes("generative-dialogue.css")) failures.push(path+": retired stylesheet reference");
    }
  }
}
const failures=[];
for(const dir of ["app","components","content","lib","public"]) await scan(dir,failures);
assert.equal(failures.length,0,"Retired editorials still have dependencies:\n"+failures.join("\n"));
console.log("Retired editorial selectors: "+retired.length+" names absent across runtime source and public text assets.");
