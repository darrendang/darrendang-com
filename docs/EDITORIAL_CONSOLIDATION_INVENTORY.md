# Phase 10A editorial consolidation inventory

**Baseline:** December 8, 2026, website main `08530e173703f5a3d9263af7168a84e2330ee053` (Phase 9 / PR 75).
**Scope:** the 69 canonical public sitemap routes, public-facing component and stylesheet inventory, public assets, and bounded technical reconciliation. This is a dated work inventory, not a new source of publication authority or an independent catalog. Decisions describe the planned treatment; they are not claims that later editorial changes have already been made.

Darren approved the staged editorial consolidation and directed Phase 10A. Preserve the reader-first architecture, original approved works, locked covers, protected family recordings/photos, stable addresses, source permissions and closed reader submissions. The website should feel like a conversation with Darren rather than a presentation about him. Do not expand navigation or add a curriculum.

## Technical baseline and reconciliation

- Prior Phase 7 PR 74 predates Phase 9. Its browser run 48083237312 passed 138 layout checks, 78 connected-reading checks, 10 cover checks and 46 contrast samples but failed both query-specific guided-path tests. Darren instructed on December 8 to ignore that branch. It is historical only, not a merge or release dependency. Use the current website main as the baseline. The Phase 10A candidate test failure was separately traced to a selector including breadcrumb links in the reading sequence. Select only the explicitly labeled reading-order list and verify exact intended destinations, both with and without JavaScript.
- Phase 9 main validation run 48087347364 passed 69 pages, 2,606 local references, 266 bookmarks and 85 media references. Production workflow 48087347376 succeeded; IndexNow received 60 URLs. Independent served-revision verification is still separate.
- Phase 10A applies the common cover component and original aspect ratios to Books 1 and 2, preserving the Phase 9 front-only presentation and all author copy. Books 3–5 keep the same component. Verify exact cover blob identities and geometry.
- Guided entries use ordinary links with the path query and the closing component observes the browser URL. The browser gate must exercise both complete sequences, Back/Forward, independent entry, and the no-script continuation links. CI and production must pass before completion.
- No legacy content or asset is deleted in this inventory stage. Retire only when the relevant later stage has migrated useful links and passed dependency, preservation and export checks.

## Page dispositions (69)

Keep = preserve the useful current presentation. Refine = small targeted changes. Consolidate = reduce overlapping material or templates. Protect = preserve exact authored content/approved artifact; change only its surrounding presentation when authorized. Retire is reserved for proven obsolete elements.

| Public route | Disposition | Stage | Planned treatment |
|---|---|---|---|
| `/` | Keep | 10G | Keep the human opening and two optional journeys; rotate features only for real publication milestones. |
| `/about/` | Refine | 10F | Preserve personal experiences; expose independently verified professional biography without another résumé. |
| `/books/` | Refine | 10D | Keep the independent book shelf and direct purchase choices; emphasize what each book offers. |
| `/writing/` | Refine | 10G | Keep six compact maps, optional full catalog and recent writing. Make Recent Writing immediately reachable; dates must be supported. |
| `/explore/` | Keep | 10G | Keep as lightweight alternate entry; no extra navigation tier. |
| `/letters/` | Refine | 10E | Preserve the intimate opening and family relationships; avoid another large list. |
| `/papers/` | Refine | 10F | Keep the five-paper map; support direct access to shorter essays, longer frameworks, and the applied board paper. |
| `/ideas/` | Keep | 10C | Retain the three recognizable questions and links to specific examples. |
| `/speaking/` | Refine | 10F | Verify selected appearances and publication links; keep speaking inquiry clear. |
| `/buy/` | Keep | 10D | Functional language/format/seller choices. Confirm external destinations and order status; no speculative dates. |
| `/the-way/` | Keep | 10G | Short human introduction; optional guides and exact Constitution remain reachable. |
| `/use-the-way/` | Refine | 10G | Keep the dinner-table example for readers seeking the Five Movements; no compulsory instruction. |
| `/the-way/constitution/` | Protect | 10G | Exact ratified text; navigation aids only, never ordinary editorial rewriting. |
| `/the-way/music/` | Refine | 10E | Preserve recordings, lyrics and identities. Allow language and relationship discovery without prescribed listening order. |
| `/your-way/` | Keep | 10G | Optional advice reflection, not required reading. |
| `/genome/` | Refine | 10G | Retain the Nghĩa example and privacy boundary; remove redundant architecture explanations. |
| `/dots/` | Refine | 10G | Keep as practical method reference distinct from the short idea and book. |
| `/the-way-in-motion/` | Refine | 10G | Preserve actual/hypothetical distinctions and no standalone case-study publication claim. |
| `/connect/` | Keep | 10G | Ordinary professional contact; public reader intake stays off. |
| `/independence/` | Refine | 10F | Retain necessary institutional and employment boundaries; trim repeated site-purpose language. |
| `/privacy/` | Refine | 10G | Verify actual processing services; distinguish former submissions from current closed intake. |
| `/accessibility/` | Refine | 10H | Keep conformance target qualified; add contact and verified known limitations. |
| `/reading-paths/leadership/` | Keep | 10A/10G | Repair navigation state; offer verified reading times. Keep voluntary sequence. |
| `/reading-paths/personal-discovery/` | Keep | 10A/10G | Repair navigation state; preserve the brief sequence and independent entry. |
| `/writing/family-and-legacy/` | Refine | 10G | Keep the family reading thread and direct opening answer. |
| `/writing/wisdom-and-learning/` | Refine | 10G | Remove inferred motive in the description; let the correction and workplace account speak. |
| `/writing/connection-and-creation/` | Refine | 10G | Keep cross-domain transfer and evidence; do not prescribe one method. |
| `/writing/judgment-and-agency/` | Refine | 10G | Preserve the distinction between child agency, delegated team authority and AI oversight. |
| `/writing/leadership-and-people/` | Refine | 10G | Keep concrete examples of change, learning time and knowledge transfer. |
| `/writing/technology-and-institutions/` | Refine | 10G | Keep the hypothetical pension scenario explicit and emphasize end-to-end outcomes. |
| `/papers/leadership-as-an-anchor-amid-change/` | Protect | 10F | Preserve essay, proposed model, readable disclaimer and three actionable questions. |
| `/papers/critical-thinking-is-king/` | Protect | 10F | Preserve concise essay and exact decision-boundary figure; optional reading rather than another framework. |
| `/papers/building-human-capacity/` | Protect | 10F | Preserve current v1.1 web text and figures; clearly distinguish archival v1.0 PDF. |
| `/papers/staying-in-sync/` | Protect | 10F | Preserve paper and explicit hypothetical pension scenario; keep current reference and related-reading boundary. |
| `/papers/building-agency-before-agents/` | Protect | 10F | Preserve approved paper, evidence and proposed model; improve access to executive summary and contents only. |
| `/papers/from-ai-experiments-to-institutional-capability/` | Protect | 10F | Preserve applied paper and institution boundaries; verify publication date, reading time and source citations. |
| `/letters/know-where-you-came-from-then-keep-going/` | Protect | 10E | Keep exact approved text and authored ending; verify date for chronological discovery. |
| `/letters/the-way-is-not-my-way/` | Protect | 10E | Keep exact approved letter and when/if distinction; no additional lesson after authored close. |
| `/letters/why-these-letters/` | Consolidate | 10E | Keep author's letter; retire extra reflection instruction and old multi-link block after signature. |
| `/letters/bo-oi/` | Protect | 10E | Keep original and later letters, photographs and recordings; direct jump to letter; trim surrounding navigation. |
| `/letters/me-oi/` | Protect | 10E | Keep five words, source letter, both recordings, translations and photographs; preserve culturally specific meaning. |
| `/letters/bo-me/` | Protect | 10E | Keep couple portraits and original relationship narrative; do not collapse into biography. |
| `/letters/the-way-was-us/` | Protect | 10E | Keep approved letter, featured arrangement, original recording, independent lyrics and documented performance limits. |
| `/letters/to-nathan-the-way-you-see/` | Protect | 10E | Keep exact public letter, November-only date, song and original lyric/performance distinction. |
| `/letters/the-watch-goes-on/` | Protect | 10E | Keep tribute, photographs, recording and ending; no generated moral. |
| `/books/for-those-who-come-after-us/prologue/` | Protect | 10D | Keep complete prologue and final line. Keep the approved text and optional connected reading. |
| `/books/for-those-who-come-after-us/connect-the-dots/` | Protect | 10D | Keep complete preschool story and ending. Keep the approved text and optional connected reading. |
| `/books/for-those-who-come-after-us/integrity-when-it-costs-something/` | Protect | 10D | Keep complete chapter; remove redundant editorial explanation after its lesson. Keep the approved text and optional connected reading. |
| `/books/for-those-who-come-after-us/chapter-29-excerpt/` | Protect | 10D | Keep selected passage and five Vietnamese words. Keep the approved text and optional connected reading. |
| `/books/wisdom-has-no-rank/prologue-excerpt/` | Protect | 10D | Preserve daughter's correction and author humility. Keep the approved text and optional connected reading. |
| `/books/wisdom-has-no-rank/person-i-developed/` | Protect | 10D | Keep selected text; consider a sourced standalone context sentence outside it. Keep the approved text and optional connected reading. |
| `/books/wisdom-has-no-rank/the-word-english-could-not-hold/` | Protect | 10D | Preserve personal interpretation of Nghĩa; no universal linguistic claim. Keep the approved text and optional connected reading. |
| `/books/dots/the-idea-that-did-not-belong/` | Protect | 10D | Preserve selected prologue; resolve numbered source citation for standalone reading. Keep the approved text and optional connected reading. |
| `/books/dots/who-has-no-choice-but-to-be-good-at-this/` | Protect | 10D | Preserve selected passage and contrast with conventional benchmarking. Keep the approved text and optional connected reading. |
| `/books/dots/what-did-reality-actually-say/` | Protect | 10D | Preserve evidence and limits of actual court pilot. Keep the approved text and optional connected reading. |
| `/the-way-forward/prologue/` | Protect | 10D | Preserve exact selected passages and explicit omission. Keep the approved text and optional connected reading. |
| `/books/for-those-who-come-after-us/` | Consolidate | 10A/10D | One locked front, consistent width; preserve excerpts and songs; retire older recommendation grids and internal graph language. |
| `/books/wisdom-has-no-rank/` | Consolidate | 10A/10D | Same front-cover component; prioritize story and sample; make trilogy, part structure and other detail optional. |
| `/books/dots/` | Consolidate | 10D | Lead with the preschool story; optional method detail; retire redundant older related blocks. |
| `/books/the-making-of-the-way/` | Refine | 10D | Show concrete dialogue and correction; any new excerpt needs separate publication authority. |
| `/the-way-forward/` | Consolidate | 10D | Lead with the compass and prologue; reduce competing diagrams and framework exposition. |
| `/ideas/generative-dialogue/` | Consolidate | 10C | Ground concept in an approved conversation; keep human authority and uncertainty. |
| `/ideas/collect-dots-connect-dots-create-something-new/` | Consolidate | 10C | Use the preschool example; short concept, method detail on /dots/. |
| `/ideas/living-legacy/` | Consolidate | 10C | Lead with a specific family story; condense repeated vision and stewardship exposition. |
| `/ideas/automate-the-repetition-preserve-human-judgment/` | Consolidate | 10C | Use a recognizable task and exception; preserve important judgment qualifications. |
| `/ideas/wisdom-has-no-rank/` | Consolidate | 10C | Use dinner or mentoring example; preserve distinction between insight and decision authority. |
| `/ideas/make-knowledge-travel/` | Consolidate | 10C | Show why a decision's context must survive; preserve attribution and privacy. |
| `/ideas/have-a-north-star/` | Consolidate | 10C | Use a sourced example of changing a plan to serve purpose; no invented experience. |
| `/ideas/leadership-is-not-indispensability/` | Consolidate | 10C | Show a real mentoring/delegation example; preserve accountability and limits. |

## Route implementation mapping

| Route | Source file |
|---|---|
| / | `app/(canonical)/page.tsx` |
| /about/ | `app/about/(canonical)/page.tsx` |
| /books/ | `app/books/page.tsx` |
| /writing/ | `app/writing/page.tsx` |
| /explore/ | `app/explore/page.tsx` |
| /letters/ | `app/letters/page.tsx` |
| /papers/ | `app/papers/page.tsx` |
| /ideas/ | `app/ideas/page.tsx` |
| /speaking/ | `app/speaking/page.tsx` |
| /buy/ | `app/buy/page.tsx` |
| /the-way/ | `app/the-way/(canonical)/page.tsx` |
| /use-the-way/ | `app/use-the-way/page.tsx` |
| /the-way/constitution/ | `app/the-way/constitution/page.tsx` |
| /the-way/music/ | `app/the-way/music/page.tsx` |
| /your-way/ | `app/your-way/page.tsx` |
| /genome/ | `app/genome/(canonical)/page.tsx` |
| /dots/ | `app/dots/(canonical)/page.tsx` |
| /the-way-in-motion/ | `app/the-way-in-motion/page.tsx` |
| /connect/ | `app/connect/page.tsx` |
| /independence/ | `app/independence/page.tsx` |
| /privacy/ | `app/privacy/page.tsx` |
| /accessibility/ | `app/accessibility/page.tsx` |
| /reading-paths/leadership/ | `app/reading-paths/[slug]/page.tsx` |
| /reading-paths/personal-discovery/ | `app/reading-paths/[slug]/page.tsx` |
| /writing/family-and-legacy/ | `app/writing/[theme]/page.tsx` |
| /writing/wisdom-and-learning/ | `app/writing/[theme]/page.tsx` |
| /writing/connection-and-creation/ | `app/writing/[theme]/page.tsx` |
| /writing/judgment-and-agency/ | `app/writing/[theme]/page.tsx` |
| /writing/leadership-and-people/ | `app/writing/[theme]/page.tsx` |
| /writing/technology-and-institutions/ | `app/writing/[theme]/page.tsx` |
| /papers/leadership-as-an-anchor-amid-change/ | `app/papers/leadership-as-an-anchor-amid-change/page.tsx` |
| /papers/critical-thinking-is-king/ | `app/papers/critical-thinking-is-king/page.tsx` |
| /papers/building-human-capacity/ | `app/papers/building-human-capacity/page.tsx` |
| /papers/staying-in-sync/ | `app/papers/staying-in-sync/page.tsx` |
| /papers/building-agency-before-agents/ | `app/papers/building-agency-before-agents/page.tsx` |
| /papers/from-ai-experiments-to-institutional-capability/ | `app/papers/from-ai-experiments-to-institutional-capability/page.tsx` |
| /letters/know-where-you-came-from-then-keep-going/ | `app/letters/know-where-you-came-from-then-keep-going/page.tsx` |
| /letters/the-way-is-not-my-way/ | `app/letters/the-way-is-not-my-way/page.tsx` |
| /letters/why-these-letters/ | `app/letters/why-these-letters/page.tsx` |
| /letters/bo-oi/ | `app/letters/bo-oi/page.tsx` |
| /letters/me-oi/ | `app/letters/me-oi/page.tsx` |
| /letters/bo-me/ | `app/letters/bo-me/page.tsx` |
| /letters/the-way-was-us/ | `app/letters/the-way-was-us/page.tsx` |
| /letters/to-nathan-the-way-you-see/ | `app/letters/to-nathan-the-way-you-see/page.tsx` |
| /letters/the-watch-goes-on/ | `app/letters/the-watch-goes-on/page.tsx` |
| /books/for-those-who-come-after-us/prologue/ | `app/books/for-those-who-come-after-us/prologue/page.tsx` |
| /books/for-those-who-come-after-us/connect-the-dots/ | `app/books/for-those-who-come-after-us/connect-the-dots/page.tsx` |
| /books/for-those-who-come-after-us/integrity-when-it-costs-something/ | `app/books/for-those-who-come-after-us/integrity-when-it-costs-something/page.tsx` |
| /books/for-those-who-come-after-us/chapter-29-excerpt/ | `app/books/for-those-who-come-after-us/chapter-29-excerpt/page.tsx` |
| /books/wisdom-has-no-rank/prologue-excerpt/ | `app/books/wisdom-has-no-rank/prologue-excerpt/page.tsx` |
| /books/wisdom-has-no-rank/person-i-developed/ | `app/books/wisdom-has-no-rank/person-i-developed/page.tsx` |
| /books/wisdom-has-no-rank/the-word-english-could-not-hold/ | `app/books/wisdom-has-no-rank/the-word-english-could-not-hold/page.tsx` |
| /books/dots/the-idea-that-did-not-belong/ | `app/books/dots/the-idea-that-did-not-belong/page.tsx` |
| /books/dots/who-has-no-choice-but-to-be-good-at-this/ | `app/books/dots/who-has-no-choice-but-to-be-good-at-this/page.tsx` |
| /books/dots/what-did-reality-actually-say/ | `app/books/dots/what-did-reality-actually-say/page.tsx` |
| /the-way-forward/prologue/ | `app/the-way-forward/prologue/page.tsx` |
| /books/for-those-who-come-after-us/ | `app/books/for-those-who-come-after-us/(canonical)/page.tsx` |
| /books/wisdom-has-no-rank/ | `app/books/wisdom-has-no-rank/page.tsx` |
| /books/dots/ | `app/books/dots/page.tsx` |
| /books/the-making-of-the-way/ | `app/books/the-making-of-the-way/page.tsx` |
| /the-way-forward/ | `app/the-way-forward/page.tsx` |
| /ideas/generative-dialogue/ | `app/ideas/generative-dialogue/page.tsx` |
| /ideas/collect-dots-connect-dots-create-something-new/ | `app/ideas/collect-dots-connect-dots-create-something-new/page.tsx` |
| /ideas/living-legacy/ | `app/ideas/[slug]/page.tsx` |
| /ideas/automate-the-repetition-preserve-human-judgment/ | `app/ideas/automate-the-repetition-preserve-human-judgment/page.tsx` |
| /ideas/wisdom-has-no-rank/ | `app/ideas/[slug]/page.tsx` |
| /ideas/make-knowledge-travel/ | `app/ideas/make-knowledge-travel/page.tsx` |
| /ideas/have-a-north-star/ | `app/ideas/have-a-north-star/page.tsx` |
| /ideas/leadership-is-not-indispensability/ | `app/ideas/leadership-is-not-indispensability/page.tsx` |

Three non-sitemap paths require separate treatment: `/review/`, `/books/the-making-of-the-way/architecture/`, and `/books/wisdom-has-no-rank/test-child-map/`. Preserve existing restrictions and do not expose them through new navigation. Noindex alone is not access control. The existing private review workflow is not reopened by this redesign.

## Shared components

| Component | Disposition | Stage | Reason |
|---|---|---|---|
| `components/BookExcerptPage.tsx` | Consolidate | 10D | Remove repeated editorial ending, preserve exact excerpt and book return link. |
| `components/BookPurchase.tsx` | Keep | 10D | Keep purchase functionality; verify external offers. |
| `components/Breadcrumbs.tsx` | Keep | 10H | Stable accessible navigation and breadcrumb markup. |
| `components/CollectionGuide.tsx` | Keep | 10G | Small meaningful visual maps, no mandatory sequence. |
| `components/ConnectedDots.tsx` | Retire | 10B | Migrate useful links; remove legacy multi-card recommendation and instructional blocks after checking all callers. |
| `components/DevelopmentBookCover.tsx` | Consolidate | 10A | Use one exact-image responsive component for all five books. |
| `components/EditorialIcon.tsx` | Keep | 10G | Small decorative icons only where they clarify. |
| `components/IdeaDetailPage.tsx` | Consolidate | 10C | Replace framework-first default with narrative-led presentation. |
| `components/InteriorPage.tsx` | Keep | 10B | One consistent page frame and closing entry. |
| `components/ListeningLayer.tsx` | Refine | 10E | Optional listening; no autoplay. |
| `components/MusicCompanion.tsx` | Keep | 10E | Protect recordings, lyrics and provenance; optional listening. |
| `components/PracticeGuide.tsx` | Refine | 10G | Retain where readers actively seek guidance; do not prescribe a course. |
| `components/ReadingFragmentLink.tsx` | Keep | 10A | Preserve theme bookmark and history behavior. |
| `components/ReadingPathContinuation.tsx` | Refine | 10A | Select the deliberate reader path from the actual URL. |
| `components/RelatedReading.tsx` | Consolidate | 10B | Optional further references only; no competing primary next read. |
| `components/SiteChrome.tsx` | Keep | 10G | Existing simple header/footer, no new primary navigation. |
| `components/SiteNavigation.tsx` | Keep | 10A | Test keyboard/mobile behavior. |
| `components/WorkStructuredData.tsx` | Keep | 10H | Keep metadata aligned with visible work and author. |
| `components/WritingCollection.tsx` | Keep | 10G | Keep differentiated format guides and searchable catalog. |
| `components/WritingIndex.tsx` | Refine | 10G | Verified chronological discovery and direct title search. |
| `components/WritingTakeaway.tsx` | Refine | 10B | Single connected reading, optional themes, no forced moral or automatic continuation. |

## Stylesheets

All stylesheet files in the baseline are inventoried below. A legacy filename does not prove a stylesheet is unused. Review overlapping selectors and cascade interactions before removing any rule. Component/page-local styles and current font, contrast, SEO, cover, purchase and protected-media styling remain governed by their purpose.

| Stylesheet | Disposition | Stage |
|---|---|---|
| `app/(canonical)/home.module.css` | Keep pending targeted review | 10H |
| `app/book-excerpts.css` | Keep pending targeted review | 10H |
| `app/book-purchase.css` | Keep pending targeted review | 10H |
| `app/book-visuals.css` | Consolidate after usage proof | 10B/10H |
| `app/book2-preview.css` | Consolidate after usage proof | 10B/10H |
| `app/books/shelf.module.css` | Keep pending targeted review | 10H |
| `app/editorial-previews.css` | Consolidate after usage proof | 10B/10H |
| `app/fonts.css` | Keep pending targeted review | 10H |
| `app/generative-dialogue.css` | Consolidate after usage proof | 10B/10H |
| `app/genome.css` | Consolidate after usage proof | 10B/10H |
| `app/globals.css` | Consolidate after usage proof | 10B/10H |
| `app/ideas/ideas.module.css` | Keep pending targeted review | 10H |
| `app/letters/bo-oi/page.module.css` | Keep pending targeted review | 10H |
| `app/letters/the-watch-goes-on/page.module.css` | Keep pending targeted review | 10H |
| `app/letters/the-way-was-us/page.module.css` | Keep pending targeted review | 10H |
| `app/letters/to-nathan-the-way-you-see/page.module.css` | Keep pending targeted review | 10H |
| `app/listen.css` | Keep pending targeted review | 10H |
| `app/map-motif.css` | Consolidate after usage proof | 10B/10H |
| `app/music-companion.css` | Keep pending targeted review | 10H |
| `app/nathan-style.css` | Keep pending targeted review | 10H |
| `app/paper-full.css` | Keep pending targeted review | 10H |
| `app/papers/building-human-capacity/human-capacity.module.css` | Keep pending targeted review | 10H |
| `app/papers/critical-thinking-is-king/essay.module.css` | Keep pending targeted review | 10H |
| `app/papers/leadership-as-an-anchor-amid-change/essay.module.css` | Keep pending targeted review | 10H |
| `app/papers/staying-in-sync/paper.module.css` | Keep pending targeted review | 10H |
| `app/seo.css` | Keep pending targeted review | 10H |
| `app/site-contrast.css` | Keep pending targeted review | 10H |
| `app/the-way/music/music-journey.css` | Keep pending targeted review | 10H |
| `app/trilogy.css` | Consolidate after usage proof | 10B/10H |
| `app/v2-1.css` | Consolidate after usage proof | 10B/10H |
| `app/v2-brand.css` | Consolidate after usage proof | 10B/10H |
| `app/way-ux.css` | Consolidate after usage proof | 10B/10H |
| `app/writing/WritingThemes.module.css` | Keep pending targeted review | 10H |
| `components/CollectionGuide.module.css` | Keep pending targeted review | 10H |
| `components/Discovery.module.css` | Keep pending targeted review | 10H |
| `components/EditorialPages.module.css` | Keep pending targeted review | 10H |
| `components/InteriorPage.module.css` | Keep pending targeted review | 10H |
| `components/RelatedReading.module.css` | Keep pending targeted review | 10H |
| `components/SiteChrome.module.css` | Keep pending targeted review | 10H |
| `components/WritingCollection.module.css` | Keep pending targeted review | 10H |
| `components/WritingTakeaway.module.css` | Keep pending targeted review | 10H |

## Public assets

These are the existing public-tree files at the baseline. This is a retention/dependency inventory, not authority to publish new assets. The rendered-media reference inventory is generated from the validated export in the Phase 10A CI artifact, including asset paths, pages that reference them, and visible legacy blocks. A file with no detected direct HTML reference may still serve CSS, metadata, scripts, download links, protected media or external inbound links.

| Public file | Disposition | Note |
|---|---|---|
| `public/audio/Song-Brazil-Nossa-Vez.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-Carry-It-Forward.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-France-CE-QUON-EN-FAIT.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-Germany-Weiterdenken-Think-Further.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-Italian-Da-Qui-in-Poi.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-Japan-Beyond-Here-Further-Ahead.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-Korea-In-Our-Own-Way.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-Mainland-Mandarin-The-Next-Stroke.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-Mom-English-sept-2026.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-No-Rank.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-Spain-Queda-Mucho-por-Decir.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-Take-The-Best.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-The-Shape-Beneath.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-The-Watch-Goes-On-RADM-Nowakowski.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-The-Way-Was-Us-v2-pop-opera.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-The-Way-You-See-Nathan.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-Traditional-Chinese-Taiwan-Leave-a-Little-Blank-Space.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-United-States-Room-to-Become.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-Vietnam-Di-Xa-Hon.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-You-Are-My-Way1.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-bo-oi.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-me-oi.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/Song-my-father-english.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/about-darren-a-life-between-worlds.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/about-what-im-trying-to-leave-behind.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/book1-ch09-connect-the-dots.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/book1-ch29-what-i-hope-you-keep.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/book1-chapter18-integrity-when-it-costs-you-something.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/book1-prologue-when-you-need-me.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/for-those-who-come-after-us.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/homepage-why-this-exists2.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/letters-why-these-letters.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/the-way-a-stronger-starting-point-v2.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/the-way-constitution-introduction.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/the-way-homepage-why-this-exists.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/the-way-stronger-starting-point.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/audio/your-way-now-it-becomes-yours.mp3` | Protect | Approved recording/media identity; verify reachability before any presentation change. |
| `public/book4-architecture.css` | Keep | Operational public file; verify references before any cleanup. |
| `public/book4-architecture.js` | Keep | Operational public file; verify references before any cleanup. |
| `public/darrendang-20261005-search-indexing.txt` | Keep | Operational public file; verify references before any cleanup. |
| `public/docs/Building_Human_Capacity_Darren_Dang.pdf` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/docs/Critical_Thinking_Is_King_Darren_Dang.pdf` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/docs/From_AI_Experiments_to_Institutional_Capability_Darren_Dang.pdf` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/docs/Staying_in_Sync_Darren_Dang.pdf` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/docs/critical-thinking-instruct-assess-redirect-v1.1.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/docs/critical-thinking-instruct-assess-redirect-v1.2.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/docs/leadership-anchor-v1.1.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/2003-me-and-baby-phi-tam.JPG` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/2003-me-and-baby-phi-tam.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/bo-chair-khoa-iv-thu-duc.JPG` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/bo-chairman-pfac.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/bo-chairman-pfac.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/bo-char-khoa-iv-thu-duc.png` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/bo-first-arrival-to-us.JPG` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/bo-first-arrival-to-us.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/bo-khoa-iv-thu-duc.png` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/bo-pfac-polaroid.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/bo-pfac-polaroid.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/bo_me_classic_bw.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/bo_me_cruise.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/book1-social-preview.png` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/book4-evolution-of-the-way-display.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/book4-evolution-of-the-way.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/book5-way-forward-cycle.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/darren-chrystina-rings.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/darren-chrystina-rings.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/darren-chrystina-vow-renewal-santorini.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/darren-chrystina-vow-renewal-santorini.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/darren-headshot.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/dots-cover.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/family-prpc.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/family-prpc.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/for-those-who-come-after-us-back.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/for-those-who-come-after-us-front-book-v3.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/for-those-who-come-after-us-front-home-v3.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/for-those-who-come-after-us-front-v2.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/for-those-who-come-after-us-front.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/me_and_mom.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/me_profile_beautiful.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/me_red_st._john_chair.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/me_with_venus_statue.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/nowakowski-challenge-coin-back.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/nowakowski-challenge-coin-front.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/nowakowski-darren-chrystina-retirement.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/nowakowski-del-toro-lauper-darren-chrystina.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/nowakowski-madison-uss-iowa.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/nowakowski-nathan-family-vsa-gala.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/nowakowski-retirement-color-guard.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/nowakowski-usna-mids-vsa-gala.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/nowakowski-zack-pia-vsa-gala.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/nowakowski-zack-usna-appointment.jpg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/papers/building-agency-before-agents/figure-01-agency-gap.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/papers/building-agency-before-agents/figure-02-agency-first-gates.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/papers/building-agency-before-agents/figure-03-delegation-boundary.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/papers/building-agency-before-agents/figure-04-learning-loop.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/papers/building-human-capacity/figure-01.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/papers/building-human-capacity/figure-02.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/papers/building-human-capacity/figure-03.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/papers/building-human-capacity/figure-04.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/papers/building-human-capacity/figure-05.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/pleiku-extended-family-bw.JPG` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/pleiku-extended-family-bw.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/site-social-preview.svg` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/the-making-of-the-way-cover.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/the-way-forward-display.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/the-way-forward.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/images/wisdom-has-no-rank-cover.webp` | Protect | Retain existing public artifact or approved delivery derivative; check identity and dependencies before retirement. |
| `public/review-console-v2.js` | Protect | Separate review surface; keep permissions and noindex boundary. Noindex is not authentication. |
| `public/review-console.css` | Protect | Separate review surface; keep permissions and noindex boundary. Noindex is not authentication. |
| `public/review-governance.css` | Protect | Separate review surface; keep permissions and noindex boundary. Noindex is not authentication. |
| `public/review-governance.js` | Protect | Separate review surface; keep permissions and noindex boundary. Noindex is not authentication. |
| `public/review-publishing.css` | Protect | Separate review surface; keep permissions and noindex boundary. Noindex is not authentication. |
| `public/videos/The-Watch-Goes-On-RADM-Nowakowski-Web_24mb.mp4` | Protect | Approved recording/media identity; verify reachability before any presentation change. |

## Phase 10B–10H handoff

10B: migrate legacy ConnectedDots blocks, retain one clear Connected Reading invitation, consolidate optional related links and remove repeated reflection instructions. 10C: narrative-led Ideas pages. 10D: independent book presentation and protected excerpt endings. 10E: protected letters and music. 10F: credible professional papers, About and Speaking. 10G: concise discovery and utility pages with supported dates. 10H: dependency-proven legacy cleanup, visual/user review, accessibility, search and final synchronization.

Do not use this inventory to justify rewriting a locked work, exposing private records, removing protected media, or claiming an unverified release or reader outcome.

### Phase 10B initial subtraction

The legacy ConnectedDots component is removed from the active source. Three book pages use the existing collapsed RelatedReading component instead; Book 2/3 duplicate series actions are consolidated there. Why These Letters retains its signed article and drops the separate lesson and excess navigation. Book 5's final series invitation becomes optional links. Connected Reading is the primary shared label. Deeper framework sections, excerpt-ending review, other genre refinements and dependency-proven CSS retirement remain later stages. The original inventory remains a dated baseline, not a claim that each page is already fully consolidated.
