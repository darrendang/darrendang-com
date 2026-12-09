# Phase 10H — final editorial review, working acceptance record

**Status:** REVIEW IN PROGRESS. Technical baseline observed December 8, 2026; final candidate verification and author review remain separate.

**Baseline:** Phase 10G PR 82, validated head 072f13cca7a5cba3b760e5035e31e61798d90f7b and merged main c44c11940032a282e21c1eafc03a268c211e80f2. Validation run [48145277069](https://github.com/darrendang/darrendang-com/actions/runs/48145277069). Phase 10F production deployment 48144893948 succeeded. At initiation, Phase 10G production run 48146629372 had not yet been independently verified as live.

## Observed baseline

- 69 public routes and 69 dated route dispositions; 2,610 local references, 291 bookmarks and 85 media references checked; publication audit reported zero findings.
- 138 responsive layout checks, 78 connected-reading checks, ten detail-cover checks and 44 computed contrast samples; browser test reported zero findings. Shelf widths matched across all five books at each tested width.
- Both guided reading paths, no-script continuation, browser history, mobile menu, theme navigation, recent writing and accent-insensitive search are part of the passing gate.
- Zero legacy Connected Dots sections. The protected source and release checks remain in force.

## Initial repairs

Targeted CSS retirement follows source inspection and the removal of the old Idea layouts and Book 2 trilogy panels. The candidate has a new complete runtime source dependency gate; do not treat retirement as verified until it passes. Retain active quote, book-part and contrast rules. Correct one visible literal Markdown emphasis delimiter in The Person I Developed Developed Me, without altering the authored words. Leave all other source works and public asset bytes untouched. No further wholesale CSS deletion based only on a name or a public sitemap is authorized.

## Review by the existing ten-category rubric

| Category | Evidence available | Remaining acceptance evidence |
| --- | --- | --- |
| Intellectual substance | Existing approved works, source examples, bounded hypothetical scenarios | Read all summaries and bridges for fidelity; verify citation destinations |
| Authenticity and voice | Narrative Ideas, first-person About and personal music introduction | Author read of revised public framing; preserve exact authored endings |
| Philosophical coherence | Single Connected Reading and optional guides | Review that suggestions invite rather than teach |
| Information architecture | Stable 69 routes and passing internal reference, fragment and journey tests | Inspect rendered hierarchy, desktop and mobile |
| Thematic discovery | Six themes, recent writing, catalog search and sorting | Review first-time-reader clarity and keyboard access |
| Professional credibility | Existing biography, speaking and publication links; independence language | Recheck external destination availability; distinguish independently confirmed from unavailable |
| Editorial consistency | Shared layout, dates and media safeguards; retired heading blocks | Review labels and metadata, spot residual internal jargon |
| First-time engagement | Homepage with two voluntary journeys and independent collections | Inspect actual rendered entry points and first-time reader evidence |
| Book presentation | Five approved covers, consistent shelf sizes, excerpts and purchase checks | Inspect the rendered shelf/detail pages and exact retail destinations |
| Reader retention | Optional connected reading and recent work, no reader submission prompts | Reader journey evidence, not audience analytics or invented engagement metrics |

No numerical category scores are assigned at this stage. The standard requires rendered desktop/mobile review for a 9; a 10 requires exceptional clarity and no material unresolved defect.

## Final evidence and handoff

- Candidate CI: existing build, static, publication, browser, protected asset, audio and privacy checks plus retired-selector dependency check.
- CI editorial-review artifact: 69 routes at each of 320px and 1440px, initial viewport screenshots and a page review index (headings, first portion of public main text, counts, missing alt attributes, outgoing links and next reading). Screenshots cover the initial viewport, not the whole page or opened disclosures; an index or screenshot is not a human editorial judgment.
- Read the full authored and editorial surfaces separately where needed. Review external retail, professional and scholarly links without treating a blocked fetch as an invalid destination or a valid URL format as proof of availability.
- After merge, compare the production deployment revision and independently inspect the served website; search-engine snapshots may lag.
- Record any remaining source gaps, author corrections, browser/visual findings and explicit acceptance. No new canonical philosophy, unpublished work, consent, feedback intake, or independent accessibility certification is implied.

## Follow-up review and selected implementation (December 8)

PR 83 validation run 48147615131 passed and produced 138 initial-viewport captures for 69 public routes. The follow-up review is recorded in [PR 83 review comment](https://github.com/darrendang/darrendang-com/pull/83#issuecomment-7530561643). The previous acceptance record remains a working record. Darren agreed to implement selected 10H subparts after observing that the new site is much cleaner and more accessible.

- **10H.1:** Increase all five mobile shelf thumbnails using shared CSS, preserving their exact image sources and proportions; give the home portrait a modest increase and compact narrow-screen headings, breadcrumb spacing and collection entry spacing. Preserve authored prose and desktop layout.
- **10H.2:** Default from Bố Ơi to Mẹ Ơi and from The Way Is Not My Way to Know Where You Came From. Then Keep Going. Preserve the former cross-disciplinary connections as optional further reading. The explicitly selected leadership and personal-discovery sequences remain unchanged.
- **10H.3:** Show the nine-letter catalog before its reading guide; render small format title indexes without requiring another disclosure. Present the two short essays before the longer paper group, move recent writing and existing format navigation ahead of thematic maps, and expose Music in the shared footer and existing format browse links. Preserve the six themes, full library search, direct routes and existing primary navigation.
- **10H.5 (partial):** Require first-viewport image decoding before screenshot capture; add six selected section screenshots per tested width, mobile minimum cover-width checks, direct catalog, ordering, music access and default continuation regressions. The evidence is not a completed human review or a formal accessibility certification.

**Not undertaken in this candidate:** 10H.4 professional appearances and retailer/publisher refresh pending source-backed verification; full post-change editorial acceptance and direct live-site verification. No new claims, media, source works, analytics, intake or architecture. No numerical category scores are promoted until the rendered candidate is reviewed.

## Author approval and release follow-up, December 8

Darren approved implementing all remaining review recommendations and deploying. PR 83 final candidate eaf753a3548529741ddb6e6ceb787179ee1bab57 passed run 48157907308 and merged as 61f678929e4cde0f73803533227964255cdc4c13. Validation: 69 public pages, 2,681 local references, 291 bookmarks, 85 media references, 138 responsive checks, 78 connected-reading checks, 10 detail-cover checks, 44 computed contrast samples, zero reported automated findings; all five shelf covers measure 80px at 320px and approximately 86px at 390px. The editorial-review artifact contains 138 initial captures and 12 selected section captures. All 138 records report zero visible-image decoding failures and zero missing alt attributes. The mobile and desktop captures of the changed home, Books, Writing, Letters, Papers and music surfaces and six selected sections were visually inspected; the new direct entry points and cover sizing are evident. This is not exhaustive full-scroll inspection or a formal accessibility audit. Production workflow for the PR 83 merge was triggered; confirm its conclusion and served revision separately.

### 10H.4 — professional and availability review

Use the existing public biography and the October 23, 2024 Resultant podcast transcript for the concrete court example. The transcript describes consolidating case-system information and using it during the pandemic to support scheduling and visibility of workload and capacity. No quantified causal outcome or sole credit is claimed.

- September 2, 2026: CalSTRS board education, practical AI and responsible oversight. The September 24 CEO report, page 2, confirms Darren's presentation on September 2: https://www.calstrs.com/files/ff4a69492/TRB%2B2026-09%2BItem%2B11.00.pdf . The source-project evidence confirms the co-presentation with Steve Delaney. No CalSTRS endorsement implied.
- September 24, 2026: NCPERS Public Pension HR Summit, Upskilling Staff through AI Tools. The organizer's completed event page and the previously verified exact session record support the title and date: https://www.ncpers.org/2026-public-pension-hr-summit . The session's delivery is already recorded in the governed professional evidence register. The embedded session URL was not retrievable in this check.
- December 3, 2026: CALAPRS Advanced Course in Retirement Plan Administration. The official event page confirms December 2–4 in San Jose; the public November 18 Pasadena retirement board agenda packet reproduces the draft program naming Darren for the December 3 AI session. Exact delivery is not newly verified, so the public description explicitly says the published program lists the session. No presentation deck is released.
- The Gov CIO Outlook article URL and sample retailer product endpoints (Book 1 Amazon, IngramSpark, Apple Books and Audible; Book 2 print and Kindle) were retried but direct content retrieval remained unavailable in this session. Existing approved product identifiers, verified-on records, retailer links, prices and publication states are unchanged. URL/catalog validation is not proof of current purchasability. Complete independent retailer testing remains open. No promotion of preorders to released editions or third-party catalog lead to publication authority.

A restrained Ideas variation removes a redundant repeated pull-quote from Have a North Star, keeping its story, purpose and source reading. Two shelf status labels use sentence case without changing their meaning. No additional primary navigation, new framework, redesigned cover, private content, institutional endorsement or audience metric is introduced.

Final release acceptance remains bounded by candidate CI, actual deployment, current rendered inspection and the outstanding external retrieval gaps. The author approves implementation and deployment, not a fabricated numerical rating or accessibility certification.

## Stable baseline adoption — December 8

Darren explicitly approved canonization and stabilization. PR 83 production and validation succeeded. PR 84 candidate validation 48163876882 succeeded (69 public pages, 2,682 local references, 291 bookmarks, 85 media references, 138 responsive layouts, 78 Connected Reading checks, ten detail-cover checks, 44 computed contrast samples, eleven retired selector names, zero reported automated findings), and PR 84 merged at c289e7e0eac7203f8322cc6f53e212ca4d45367b. Production run [48164704277](https://github.com/darrendang/darrendang-com/actions/runs/48164704277) and main validation [48164704369](https://github.com/darrendang/darrendang-com/actions/runs/48164704369) track that merge; check their actual result independently. The stable decision protects the reviewed design and shifts future work to maintenance/content stewardship. This does not certify a score, full-scroll manual review, formal accessibility conformance, reader behavior or fresh retailer/publisher availability. Remaining verification gaps are bounded maintenance items, not reasons for redesign. The release evidence remains associated with the exact revision reviewed.

## December 9 family-letter asset update

Darren uploaded the original Phi Tâm MP3 and Zachary's USNA graduation photograph to the website's public folders. The follow-up implementation uses the exact uploaded original audio and adds the family graduation image after the graduation passage, while retaining the existing grandmother photograph. It removes the temporary ten-part audio-transfer workaround and updates the audio manifest for both new MP3 uploads. Madison's separate new audio is registered as pending route review and is not linked by this change. Audio metadata was inspected; no exact birthday or age is present. The graduation WebP contains no EXIF/XMP chunk. The release candidate adds explicit export and browser checks for the second photograph, the original audio fingerprint and user-controlled playback. Validation/deployment must be confirmed independently.
