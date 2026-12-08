import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { WritingIndex } from "@/components/WritingIndex";
import { themePagePath, themesForWork, writingThemes } from "@/content/writing-themes";
import { newestDatedWorks, publicationDateLabel, writingWorks } from "@/content/writing";
import { pageMetadata } from "@/lib/seo";
import { CollectionStructuredData } from "@/components/CollectionGuide";
import { ReadingFragmentLink } from "@/components/ReadingFragmentLink";
import discovery from "@/components/Discovery.module.css";
import styles from "./WritingThemes.module.css";
import { ThemeIcon, WorkIcon } from "@/components/EditorialIcon";

const path = "/writing/";
const featuredTheme = "judgment-and-agency";
const description = "Explore six connections across Darren Dang’s books, letters and papers, from what we inherit at home to how people use judgment at work.";

export const metadata = pageMetadata(path, {
  title: "Writing by Theme",
  description,
});

const catalog = writingWorks.map((work) => ({
  ...work,
  themes: themesForWork(work.href).map((theme) => theme.title).join(" "),
}));

// A fragment selects the same map and menu entry, even with JavaScript off.
const chosenEntries = writingThemes.map(({ id }) =>
  `[data-theme-explorer]:has([data-writing-theme="${id}"]:target) [data-theme-choice="${id}"]`
);
chosenEntries.push(`[data-theme-explorer]:not(:has([data-writing-theme]:target)) [data-theme-choice="${featuredTheme}"]`);

const featuredWorks = writingThemes.map(({ steps }) => steps[0].work);
const recent = newestDatedWorks(writingWorks).slice(0, 3);

export default function WritingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className={discovery.page}>
        <div className={styles.frame}>
          <Breadcrumbs path={path} title="Writing" tone="paper" />
          <header className={discovery.intro}>
            <h1>Writing</h1>
            <p>I write about family, learning, leadership and technology. Some stories connect across those subjects in ways I did not expect. Explore one of those connections, browse recent work or find something by title.</p>
          </header>
          <nav className={styles.shortcuts} aria-label="On this page">
            <ReadingFragmentLink href="#themes">Explore by theme <span aria-hidden="true">↓</span></ReadingFragmentLink>
            <ReadingFragmentLink href="#recent-writing">Recent writing <span aria-hidden="true">↓</span></ReadingFragmentLink>
            <ReadingFragmentLink href="#catalog">Search all writing <span aria-hidden="true">↓</span></ReadingFragmentLink>
          </nav>
            <nav className={styles.collections} aria-label="Browse by format">
              <span>Browse by format</span>
              <Link href="/books/">Books</Link>
              <Link href="/letters/">Letters</Link>
              <Link href="/papers/">Papers</Link>
              <Link href="/ideas/">Ideas</Link>
              <Link href="/the-way/music/">Music</Link>
            </nav>
          <section className={styles.recent} aria-labelledby="recent-writing">
            <h2 id="recent-writing" tabIndex={-1}>Recent writing</h2>
            <ul role="list">
              {recent.map(work => <li key={work.href}>
                <WorkIcon href={work.href} />
                <div>{work.publishedOn && <time dateTime={work.publishedOn}>{publicationDateLabel(work.publishedOn)}</time>}{work.readingMinutes && <span> · About {work.readingMinutes} min read</span>}<h3><Link href={work.href}>{work.title}</Link></h3><p>{work.summary}</p></div>
              </li>)}
            </ul>
          </section>

          <div className={styles.explorer} data-theme-explorer="">
            <style>{`${chosenEntries.join(", ")} { --choice-edge: var(--bronze); --choice-fill: var(--ivory); }`}</style>
            <nav aria-label="Writing themes" className={styles.themeNav}>
              <h2 id="themes" tabIndex={-1}>Explore by theme</h2>
              <p>Follow a theme or start with its featured work.</p>
              <ul role="list">
                {writingThemes.map(({ id, title, steps }) => (
                  <li key={id} data-theme-choice={id}>
                    <ReadingFragmentLink className={styles.themeLink} href={`#${id}`}><ThemeIcon theme={id} />{title}<span aria-hidden="true"> →</span></ReadingFragmentLink>
                    <Link className={styles.featureLink} href={steps[0].work.href}>{steps[0].work.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={styles.maps}>
              {writingThemes.map(({ id, title, question, takeaway, steps, furtherWorks }) => (
                <section id={id} key={id} className={styles.map} tabIndex={-1} data-writing-theme={id} data-featured={id === featuredTheme || undefined} aria-labelledby={`${id}-question`}>
                  <p className={styles.mapLabel}>Reading map <span aria-hidden="true">/</span> {title}</p>
                  <h2 id={`${id}-question`}>{question}</h2>
                  <ol aria-label="Suggested reading order" className={styles.stops} role="list">
                    {steps.map(({ work, label, connection }) => (
                      <li key={work.href}>
                        <p className={styles.stepLabel}><WorkIcon href={work.href} />{label}</p>
                        <h3><Link href={work.href}>{work.title}</Link></h3>
                        <span className={styles.format}>{work.format}</span>
                        <p className={styles.connection}>{connection}</p>
                      </li>
                    ))}
                  </ol>
                  <div className={styles.takeaway}>
                    <h3>What connects them</h3>
                    <p>{takeaway}</p>
                  </div>
                  <details className={styles.further}>
                    <summary>More on {title.toLowerCase()} ({furtherWorks.length})</summary>
                    <ul>{furtherWorks.map((work) => <li key={work.href}><Link href={work.href}>{work.title}</Link> <span>{work.format}</span></li>)}</ul>
                  </details>
                  <div className={styles.mapLinks}>
                    <Link className={styles.back} data-theme-detail="" href={themePagePath(id)}>More on {title.toLowerCase()} <span aria-hidden="true">→</span></Link>
                    <ReadingFragmentLink className={styles.back} href="#themes">Choose another theme <span aria-hidden="true">↑</span></ReadingFragmentLink>
                  </div>
                </section>
              ))}
            </div>
          </div>

          <section className={styles.catalog} id="catalog" aria-labelledby="catalog-heading" tabIndex={-1}>
            <h2 id="catalog-heading">Find a particular work</h2>
            <WritingIndex works={catalog} compact />

          </section>
          <aside className={styles.endnote} aria-label="How the writing fits together">
            <p>From a letter to a child to a paper on leadership, the question is what we can pass on that helps someone else find their own way.</p>
            <Link href="/the-way/">Explore The Way <span aria-hidden="true">→</span></Link>
          </aside>
        </div>
        <CollectionStructuredData path={path} title="Writing by Theme" description={description}
          listName="Featured writing by theme" works={featuredWorks} />
      </main>
      <SiteFooter />
    </>
  );
}
