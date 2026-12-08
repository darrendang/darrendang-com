import { Suspense } from "react";
import { siteUrl } from "@/lib/seo";
import { readingPaths } from "@/content/reading-paths";
import { writingWorks } from "@/content/writing";
import { writingConnectionFor } from "@/content/writing-connections";
import { themePagePath, themesForWork } from "@/content/writing-themes";
import { ReadingPathContinuation } from "./ReadingPathContinuation";
import styles from "./WritingTakeaway.module.css";

type NextReadingProps = {
  href: string;
  title: string;
  connection: string;
  label: string;
  guide?: { href: string; title: string };
};

function NextReading({ href, title, connection, label, guide }: NextReadingProps) {
  return (
    <div className={styles.next} data-next-reading={guide ? "journey" : "work"}>
      <p className={styles.label}>{guide && <><a href={guide.href}>{guide.title}</a> · </>}{label}</p>
      <a className={styles.title} data-next-title="" href={href}>{title}</a>
      <p className={styles.bridge} data-reading-connection="">{connection}</p>
    </div>
  );
}

export function WritingTakeaway({ path, closingLine }: { path: string; closingLine?: string }) {
  const work = writingWorks.find((entry) => entry.href === path);
  if (!work) return null;
  const themes = themesForWork(path);
  const related = writingConnectionFor(path);
  if (!related) throw new Error(`Add a connected reading for ${path}`);
  const { work: next, connection } = related;
  const direct = (
    <NextReading href={next.href} title={next.title} connection={connection} label={`Connected Reading · ${next.format}`} />
  );
  const choices = readingPaths.flatMap((guide) => {
    const index = guide.stops.findIndex((step) => step.href === path);
    if (index < 0) return [];
    const nextStop = guide.stops[index + 1];
    const href = nextStop ? `${nextStop.href}?path=${guide.slug}` : guide.continueHref;
    const title = nextStop ? nextStop.work.title : guide.continueLabel;
    const guideHref = `/reading-paths/${guide.slug}/`;
    return [{
      slug: guide.slug, href, title, guideTitle: guide.title,
      panel: <NextReading href={href} title={title} connection={guide.stops[index].nextConnection}
        guide={{ href: guideHref, title: guide.title }} label={nextStop ? `Connected Reading · ${index + 2} of ${guide.stops.length}` : "Connected Reading · Beyond this path"} />,
    }];
  });
  // A letter can end where the author left it; do not add a moral to it.
  const thought = closingLine ?? (work.format === "Letter" ? undefined : work.takeaway);
  return (
    <aside id="connected-reading" tabIndex={-1} className={styles.note} aria-label="Connected Reading" data-writing-close="">
      {thought && <p className={styles.thought}>{thought}</p>}
      {choices.length ? (
        <Suspense fallback={direct}>
          <ReadingPathContinuation choices={choices.map(({ slug, panel }) => ({ slug, panel }))}>{direct}</ReadingPathContinuation>
        </Suspense>
      ) : direct}
      <div className={styles.trails} data-theme-links="">
        <span>{themes.length === 1 ? "More on this subject" : "More on these subjects"}</span>
        <ul>
          {themes.map((theme) => (
            <li key={theme.id}><a href={themePagePath(theme.id)}>{theme.title}</a></li>
          ))}
        </ul>
      </div>
      {choices.length > 0 && <noscript>
        <details className={styles.pathOptions}>
          <summary>Following a reading path?</summary>
          <ul>{choices.map(({ slug, href, title, guideTitle }) =>
            <li key={slug}>{guideTitle} · <a href={href}>{title}</a></li>
          )}</ul>
        </details>
      </noscript>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebPage", "@id": siteUrl + path,
        url: siteUrl + path, name: work.title, relatedLink: siteUrl + next.href,
      }).replace(/</g, "\\u003c") }} />
    </aside>
  );
}
