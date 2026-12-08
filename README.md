# DarrenDang.com

Source for **DarrenDang.com — the place where Darren's ideas live**.

The homepage introduces Darren and offers two reading journeys, leadership and business or personal discovery. Books have a dedicated shelf. The writing library lets readers browse and search published selections by format. Public reader feedback and submissions stay off until Darren explicitly enables them.

## Adding work

Follow the [publishing workflow](docs/PUBLISHING_WORKFLOW.md) for source approval, catalog placement, reader connections, release checks and post-deployment verification.

Add an approved public book or idea to `content/seed.ts`. Add a paper, letter or excerpt to `content/writing.ts` with its public address and a short description. Give each work a place in a reading map in `content/writing-themes.ts`. Use a short closing takeaway where the work would benefit from one. Each map references the existing catalog entry by public address. To feature a work in a reading path, reference its existing address in `content/reading-paths.ts`. See [the December reader-discovery decision](00_Canon_Control/WEBSITE_READER_DISCOVERY_2026-12-07.md) for the governing scope.

The production source is `main`. GitHub Pages deployment and live readback establish what readers can see. Book status and publication permissions resolve through the applicable source project.

## Book purchase flow

[Buy the books](https://darrendang.com/buy/) lets readers choose a language, available format and seller. Book 1 also embeds the chooser. The catalog supports future released languages and series books. See [purchase-flow canon](00_Canon_Control/BOOK_PURCHASE_FLOW_CANON_2026-10-18.md) and [catalog maintenance](docs/BOOK_PURCHASE_CATALOG.md).

## Production architecture

- Domain: `darrendang.com`
- Registrar / DNS: Spaceship
- Hosting: GitHub Pages
- Deployment: GitHub Actions
- Front end: Next.js + TypeScript, static export
- Structured content: Sanity, read at build time where applicable

## Local development

```bash
npm install
npm run dev
```

## Validate the public repository

```bash
npm run audit:public
npm run typecheck
npm run lint
npm run build
npm run export:check
```

## Deployment status

Pushes and pull requests run validation CI. Pushes to `main` also run the production GitHub Pages build and deployment workflow; manual workflow dispatch remains available when needed.

## Repository policy

This is a public deployment repository. It contains only public-safe website code, approved public assets, and publishable content. Private project strategy, source documents, credentials, personal information, unpublished manuscripts, and confidential material are maintained separately and must never be committed here.

## Copyright and reuse

Public visibility does not make this repository open source. Unless a file explicitly says otherwise, the source code, written content, visual identity, book artwork, and other materials are copyright © 2026 Darren Dang. All rights reserved. No license to copy, redistribute, republish, or create derivative works is granted by publication of this repository.
