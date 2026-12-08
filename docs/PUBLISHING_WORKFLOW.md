# Publishing a new public work

Use this workflow for the next approved book, public excerpt, letter, paper, or idea. The website is the public projection, not the authority for the source work. Do not create a second content database or open a private manuscript in the public repository.

Read [the editorial standard](EDITORIAL_STANDARD.md) before preparing reader-facing copy. Preserve the literary voice; use visual cues only when they clarify relationships.

## 1. Resolve the release

- Establish the current source-project authority, exact approved public expression, permission to publish, and actual release status.
- Confirm author name, title, subtitle, date/version, and approved cover/media. Keep unpublished work and source material private. Record sensitive provenance in its owning private project, not in a public PR.
- Keep evidence, hypothetical examples and editorial interpretations distinguishable. The existing public theme model is an editorial lens, not a new canonical graph.

## 2. Add the work to the existing system

| Requirement | Where |
|---|---|
| Approved page and canonical address | `app/` |
| Catalog entry, title and short description | `content/writing.ts` (books and ideas originate in `content/seed.ts`) |
| One or more meaningful themes | `content/writing-themes.ts` |
| One specific next work and explanation | `content/writing-connections.ts` |
| One-line takeaway | Catalog entry or existing approved excerpt ending |
| Stable URL, description, visible author and appropriate structured data | `pageMetadata` and existing work components |
| Purchase status, when authorized | Existing bookstore catalog and scoped purchase guide |
| Optional feature | `content/reading-paths.ts` or the existing theme's three featured works |

Use the existing theme map and catalog; do not add a main navigation item for each new work. The same catalog entries feed theme pages, writing search and the sitemap. Prefer one concrete question, one clear answer and one meaningful reading connection rather than generic SEO copy. Do not force a connection unsupported by the public works.

## 3. Check the release candidate

Run the existing repository checks before publication:

```sh
npm ci
npm run audit:public
npm run audit:audio
node scripts/check-contrast-regressions.mjs
npm run check:bookstore
npm run check:search
npm run typecheck
npm run lint
npm run build
npm run export:check
```

The export gate checks public metadata, sitemap, catalog/theme membership, related-reading links, local destinations, HTML bookmarks and media. The contrast and protected-asset checks are separate. Review the page visually at narrow mobile and desktop widths, expand disclosures, navigate by keyboard, and inspect the page with JavaScript disabled. A static check is not a substitute for browser testing, source review or publication approval. The browser regression suite now runs against the static export in both validation and production, including narrow/desktop layout, cover geometry, paper-panel contrast, intentional keyboard reading paths and no-script continuation. Consult the dated Phase 10A inventory during the staged consolidation; no legacy element is removed without verifying its dependencies and protected-content requirements.

## 4. Publish deliberately

Use a feature branch and PR. Record the exact approved scope, public-safe source attribution, files changed, validation evidence and known exceptions. Merge only after the candidate passes. Production repeats the required static checks and contrast guard before deploying. Keep reader submissions disabled. Do not deploy new analytics or paid services without separate authorization.

## 5. Verify and synchronize

Verify the exact GitHub Pages deployment, served revision in `/search-manifest.json`, affected live URLs and reading paths. Record what was actually tested; distinguish a successful deployment from independent live visual verification. IndexNow acceptance is a notification receipt, not indexing. Follow [search measurement](SEARCH_MEASUREMENT.md) for actual SEO, AEO and GEO observations. For material approved changes, synchronize the scoped private control without promoting editorial navigation to canonical facts.

Keep the process small enough for future stewards to use. Adding another work should strengthen the existing reader journey rather than require a new website architecture.
