# Reader discovery on DarrenDang.com

Darren approved a full redesign on December 7, 2026. This decision replaces the September books-first sequence and navigation for the public website. The site introduces Darren as a person, then lets a reader choose a question that matters to them. The design horizon is two to three years of additional books, letters, papers and other writing.

## Reader journeys

The homepage offers two paths, Leadership & business and Personal discovery. Each offers a short sequence of real works and a way to keep reading. Readers can also open a book or search the writing library directly. The Way remains available to readers interested in the thinking that connects the work.

Add a new approved title to its collection in `content/writing.ts` or to the book or idea catalog it consumes. New writing belongs in the library when released. An editor can select an existing title for a path in `content/reading-paths.ts` or for the homepage. Growth in the collection does not require a new navigation item or homepage section. Maintain publication boundaries and the approved relationship between a letter and its companion recordings.

## Thematic discovery and one-line takeaways

On December 7, Darren approved thematic discovery across the site and directed implementation to begin with Writing. He reported that readers especially valued the line at the end of a chapter that brought the thought together. On suitable editorial pages, offer a short answer to the reader's question or name the theme that connects the page to another work. Preserve a strong existing closing when the author already supplied one.

The Writing pilot has six entry points: Family & legacy, Wisdom & learning, Connection & creation, Judgment & agency, Leadership & people, and Technology & institutions. Each offers one featured work and a small map of three linked works. State why one work illuminates the next, with an example from each public text. A reader may enter anywhere. A reading order is an editorial invitation. Claims about where an idea originated require source support.

Place each newly released public work in a relevant theme in `content/writing-themes.ts`. Keep its canonical address, catalog entry and original publication details. Use the compact catalog for readers seeking a particular title. Give the work a return link to its theme so someone arriving through search can discover the wider collection. The other collections can adopt the pattern in later phases according to their own material.

Search, answer-engine and generative-engine discovery are part of the design. Use real reader questions, visible answers, descriptive links, clear authorship and accessible static HTML. Match structured data to the content readers see. Check canonical URLs, crawlability and sitemap coverage on release. Evaluate impressions, search clicks and AI citations through their respective reporting services when data is available.

## Phase 2 collection guides

Darren directed Phase 2 to begin on December 7. For this implementation, the site applies the Writing pilot to Books, Letters, Papers and Ideas. Writing links to all four collection guides.

- Books uses each book’s existing movement, question and place in the series to connect the five books. Availability and purchase links come from the book catalogs.
- Letters links a son’s account of his parents’ shared life with Letters 001 and 002. Readers can also reach the parents’ companion recordings on their respective letter pages.
- Papers offers five Way Papers in a suggested reading order about delegation, handoffs, human capacity, judgment and leadership. The public pension paper gives boards an application of those questions.
- Ideas groups all eight public ideas by three questions. Each group links to a concrete example elsewhere in the writing.

Readers can start with any work. The Letters and Papers pages also offer a searchable index for readers who arrive with a particular title in mind. Each guide ends with a short takeaway and a link into Writing’s thematic maps. These reading orders describe an editorial relationship among published works. Future editions and additions can use the same collection structure.

## Phase 3 connections between individual works

Darren directed Phase 3 to begin on December 7. The website extends thematic discovery to people who arrive directly at a book, excerpt, paper, letter or idea. After its closing thought, each work offers one other published title and a short explanation grounded in both texts. For example, the letter Mẹ Ơi leads to The Word English Could Not Hold through Nghĩa, one of the five words in the letter. The reader can also return to the wider theme.

For future works, add a source and destination in `content/writing-connections.ts` using their canonical catalog addresses. The catalog supplies the visible title and format. Preserve an excerpt’s existing closing line. The reading order is an editorial choice for this site. The authored works retain their own provenance and meaning.

When someone follows the leadership or personal discovery sequence, use the same space to show their position and next stop. Additional reading, original songs and source documents stay accessible. The canonical page’s visible editorial link is also its structured related link. The static export checks its destination, title, explanation and return to the theme.

## Phase 4 guides to using The Way

Darren directed Phase 4 to run on December 7. The website applies the approved thematic approach to five public introductions. The Way connects a mother’s words, a daughter’s correction and a letter to the next generation. Your Way invites readers to consider a piece of advice for themselves. Use The Way shows how the Five Movements can help when two people remember the same event differently. D.O.T.S. follows an idea between fields. The Way in Motion shows how to ask what a pilot established and which questions remain open.

Each guide links a small set of existing works in a reading map and closes with one takeaway linked to Writing. Readers can share the reading map or takeaway directly. The learning cycle, the Five Movements, the D.O.T.S. method and the questions for examining case evidence serve distinct purposes. Reflection prompts are invitations for the reader. Examples retain their published form and evidence status. The editorial introductions do not change the Constitution, a source manuscript or the approval of a standalone case.

## Phase 5 introductions to Darren and his work

Darren directed Phase 5 to start on December 7. About, Speaking and The Dang Genome give three different readers a place to begin. About links three experiences Darren already named in his biography to the public accounts where a reader can examine them. Speaking helps an event host choose a subject for team leaders, technology and operations teams, or a board. The source readings are possible conversation topics. The linked court podcast is a recorded appearance. The Genome follows Nghĩa from a letter to Darren’s mother, through a passage about translation, to a letter and photographs of his parents together.

Use the catalog titles and stable addresses for these connections. Keep the person identity on About, the professional inquiry and podcast on Speaking, and the distinction between public writing and private stewardship on the Genome page. Questions and summaries on these introductory pages are editorial aids. The linked accounts, the people who lived them and the original publication decisions retain their own authority.

## Phase 6 permanent theme pages and search discovery

Darren directed Phase 6 on December 7. The six existing Writing themes now have individual, indexable addresses at `/writing/<theme>/`. The Writing map remains the compact entry point, and existing fragment addresses remain usable. Each new page provides a direct answer, a short explanation of the relationship, the existing three-work reading map, further readings and a bridge to one other theme. Individual work pages link to these permanent theme addresses. The catalog and theme model remain the source for titles and membership. These are editorial discovery pages, not independent philosophical canon.

Each theme has its own title, description, canonical URL, breadcrumbs and visible CollectionPage ItemList. The description matches the answer shown to readers; the list matches the linked public works. Static export verifies the theme pages, catalog membership, crosslinks, closing thought and sitemap inclusion. Clarify the hypothetical pension example in Staying in Sync's catalog description; do not change the authored paper. Maintain existing reader journeys, locked works, privacy boundaries, crawler settings and the closed reader-input setting.

## December 7 cover display consistency

Darren reported that the covers on the Book 4 and Book 5 detail pages appeared much smaller than the Book 3 cover. The three detail pages now share one cover component and responsive size rule. Display the full approved front at the same width for a given viewport, preserve its 2:3 aspect ratio, and use the existing approved web delivery assets. No cover artwork, source file, book status, or purchase link changes. Export checks guard the common image geometry and eliminate duplicate-width srcsets for these fixed delivery images.

## December 7 paper closing-panel contrast repair

Darren reported unreadable disclaimer text and expanded related-reading links below Further Reading on Leadership as an Anchor Amid Change. The shared article footer inherited the global dark footer background. Explicit ivory background and ink foreground restore the light reading surface for all four papers using this stylesheet. The muted disclaimer, navy disclosure label and navy links retain their existing readable colors. The global site footer remains unchanged. The contrast regression guard checks these declarations and their palette contrast ratios against the 4.5:1 minimum for normal text. This is an accessibility repair only; original articles, links and publication boundaries remain unchanged.

## Phase 8 publishing and release safeguards

Darren directed Phase 8 on December 8. The implementation focuses on sustaining the approved reader experience as new works arrive. Follow [the publishing workflow](../docs/PUBLISHING_WORKFLOW.md) for source approval, catalog and theme placement, a specific connected reading, takeaway, search metadata, protected media, and release verification. The static export gate now audits local references, HTML bookmarks, media and sitemap completeness in addition to the existing semantic discovery checks. Production also runs the contrast regression guard before deployment. No new navigation, data store, paid service or intake surface is introduced. Source review, browser QA, actual search measurement, and live verification remain separate from deterministic checks. Phase 7 comprehensive QA is not declared complete by this bounded work.

## Reader submissions

Public reader feedback, contribution prompts, submissions and public response feeds are off until Darren gives explicit instructions to turn them on. This applies to direct forms, public routes, links and third-party embeds. Ordinary professional contact and on-device library search remain available. Steward previously received records through existing private editorial controls.

## Scope and history

Darren waived any need to retain an old layout or page solely for historical continuity. The review identified repeated entry points and a growing body of professional writing that was difficult to discover. The new homepage gives up the full five-book showcase and comprehensive site directory in favor of a short choice. Books have their own shelf. Existing published works retain their own addresses where useful. The September controls document the earlier decision. Future material changes to the reader journey still require Darren’s approval. A normal Git revert and deployment can restore an earlier version. Any rollback must keep public reader submissions disabled.

## Phase 9 editorial excellence and visual discovery

On December 8 Darren requested improvements against every finding in the critical editorial review, targeting at least 9/10 in each category, with 10 as an aspiration. He also requested restrained icons and visual connectedness, natural human writing, and less focus on explaining or teaching The Way. See [the editorial standard](../docs/EDITORIAL_STANDARD.md). This is a refinement of the existing publication, not another architecture change. Preserve approved source works, canonical addresses, private boundaries and closed reader submissions. Publication accuracy, accessibility, visual QA, author voice, and actual reader evidence determine completion; a code change alone is not a score.

## Phase 10 editorial consolidation: baseline and inventory

Darren approved the staged consolidation on December 8 and directed Phase 10A. The goal is a clean, natural conversation with the reader, not further architecture expansion or repeated philosophical instruction. [The dated Phase 10A inventory](../docs/EDITORIAL_CONSOLIDATION_INVENTORY.md) classifies the 69 baseline public pages, shared components, styles and assets for later staged treatment. Carry forward browser QA onto the Phase 9 base, complete the five-book responsive front-cover presentation without altering approved artwork, and verify the two optional reading paths. Phase 10A does not rewrite approved works or retire public routes, and no later stage is declared complete. Production and validation both require the browser regression gate. Public submissions stay closed; private source and publication authority remain separate.

## Phase 10B shared editorial consolidation

Darren directed the work on December 8 to use the current website as baseline and ignore the older Phase 7 branch. The three older Connected Dots book blocks are replaced by optional related-reading disclosures; useful destinations remain available, and the separate primary recommendation remains in Connected Reading. Remove the old instructional block after Why These Letters and consolidate Book 5's redundant final navigation into optional links. Existing authored text, artwork, recordings, editions, canonical addresses and privacy boundaries are preserved. The export gate checks that the retired recommendation headings and instructional blocks do not return. This is the first subtraction pass, not completion of the individual Ideas, Books, Letters, Papers or final CSS cleanup stages. Do not delete CSS selectors shared by other pages without usage proof.

The shared optional reference component now excludes the current work, duplicate destinations and the primary Connected Reading destination. Keep the independent publication and its scholarly references intact; the change applies only to editorial navigation. Render the closing once on the static export: URL-selected guidance uses the browser store with a stable server snapshot, not a second Suspense fallback. Preserve full no-script guide links and test exactly one primary invitation. The earlier candidate passed both script-enabled journeys but failed the no-script leadership test because two copies of the same suggestion were in the DOM; the corrected candidate requires full validation before release.

## Phase 10C Ideas editorial consolidation

Darren directed Phase 10C on December 8 after approving the 10A–10B release. Keep the three collection questions and all eight canonical Idea addresses. Each detail page now uses the same narrow editorial reading layout, a concrete example from already published writing, a brief explanation, an existing pull quote, and the shared Connected Reading invitation. Further reading is optional. The preschool account is author-reported, the pension office example is explicitly hypothetical, and the dinner and mentoring accounts retain the author's uncertainty. Preserve source texts, method pages, institutional independence, reader choice, attribution and privacy. This is public editorial presentation, not a revision of a manuscript, philosophical canon or publication permissions. Prior framework-heavy page versions remain in Git history. Final release requires static and browser validation; the human editorial review remains distinct.

## Phase 10D Books editorial consolidation

Darren directed Phase 10D after Phase 10C validation. The five book detail pages prioritize a short description, available editions or selected passages, and optional further reading. The shelf retains all five independent books and direct purchase choices. Existing Book 2 part detail and Book 4/5 approved diagrams remain available in disclosures; repetitive framework, series and reflection blocks are retired from the foreground. Book 3's dedicated method page remains available. All locked cover assets, excerpts, lyrics, recordings, figure files, canonical URLs, metadata and retailer configuration are preserved; no new excerpt or edition is released. Connected Reading no longer inserts an additional editorial moral after an excerpt. Existing excerpt omissions and source qualifications are retained; reference [7] is clarified using the Book 3 English authority, without publishing the underlying oral-history material. No book status, price or publication permission is promoted. Final static/browser checks, source-text comparison and reader review remain release gates.

## Phase 10E Letters and music

Darren approved beginning Phase 10E on December 8. Preserve the signed letters and tribute, historical source letters, family photographs, authorized recordings, written lyrics, translations, original/alternate arrangement distinctions and all canonical public routes. Give Bố Ơi and Mẹ Ơi direct jumps to the letter, recordings, historical source and lyrics. Keep their chronological context and the surrounding reflections available on request rather than making them competing lessons. Consolidate redundant post-letter navigation into the shared optional Related Reading disclosure, with one primary Connected Reading recommendation and no additional editorial moral. The protected Chrystina arrangement order, original incomplete-recording notice and separate lyrics remain unchanged. Nathan's public month-only date and written-lyrics/performance distinction remain unchanged. Keep the cultural music journey's originating song, four movements, eleven native expressions, companion translations, coda and separate family song. Make explanatory background optional and the language index an open invitation; do not convert the collection to a generic playlist or change musical authority. No new publication permissions, private family content, music assets or philosophical canon. Release requires static and browser validation and distinct human editorial review.

Darren added an explicit direction during Phase 10E: showcase his love and appreciation for music, respect for culture, and celebration of uniqueness and connectedness. Lead the music page with that personal sentiment rather than a philosophical thesis. Present each work as an individual creative expression, not a representation of an entire culture. Preserve the approved musical journey and connect the existing personal songs to their letters without duplicating recordings. The family-song navigation links only to already published works.

## Books shelf cover display repair (December 8)

Darren reported that Book 1's cover appeared much smaller than the other covers on the mobile Books collection, despite the earlier detail-page correction. The shelf used automatic image width with the responsive loader, which returns a fixed URL for unregistered cover files; duplicate responsive width candidates can therefore affect intrinsic display size. Use direct unoptimized delivery of the five existing approved front images and explicit shared thumbnail width in the shelf, with height automatic to preserve each original aspect ratio. Keep the existing desktop frame and a common maximum width; do not crop, pad, replace or edit the artwork itself. Extend static and browser checks to the collection, including 320px, 390px and desktop layouts. This is a display-only correction, not a cover redesign, book-status change or navigation change.

## Phase 10F professional editorial consolidation

Darren approved beginning Phase 10F on December 8 after the Letters and Music release. Keep the public professional biography, professional speaking contact, existing appearances and published work; lead with lived public-service experience rather than promotional claims. The OCERS public biography and appointment notice corroborate the existing role and professional background; the NCPERS event page confirms the July 30 webinar and Resultant's recorded transcript establishes the October 23, 2024 interview and approximate discussion timestamps. Gov CIO Outlook's publisher announcement corroborates the existing article, but direct retrieval of its full article URL was unavailable; retain the existing publisher link and the on-site longer paper, without asserting a fresh direct-link success. The Papers collection distinguishes short essays and longer papers, with direct entry to executive summaries, contents, the applied board paper's central argument, board discussion and references. The September 2026 revision of the applied paper is not a verified first-publication day; show only the supported revision month and an approximate reading estimate. Preserve approved paper arguments, research qualifications, references, original figures, source editions, archival PDF v1.0 distinction, and all public routes. Retain the OCERS and other institution independence, public-employment and private-method boundaries. No new speaking delivery claims, employer endorsement, unpublished research, professional metrics, private tools or consulting offers. Static and browser QA and human editorial review remain separate release gates.
