import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { readingPaths } from "@/content/reading-paths";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/Discovery.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return readingPaths.map(({ slug }) => ({ slug }));
}

function getPath(slug: string) {
  const path = readingPaths.find((item) => item.slug === slug);
  if (!path) notFound();
  return path;
}

export async function generateMetadata({ params }: Props) {
  const path = getPath((await params).slug);
  return pageMetadata(`/reading-paths/${path.slug}/`, { title: path.title, description: path.introduction });
}

export default async function ReadingPathPage({ params }: Props) {
  const path = getPath((await params).slug);

  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.page}>
        <div className={styles.inner}>
          <Breadcrumbs path={`/reading-paths/${path.slug}/`} title={path.title} tone="paper" />
          <header className={styles.intro}>
            <p className={styles.sectionLabel}>Reading path</p>
            <h1>{path.title}</h1>
            <p>{path.introduction}</p>
            <p className={styles.itemLabel}>Three suggested readings. Start anywhere, stop whenever you like. Reading times exclude optional audio and related material.</p>
          </header>
          <ol className={styles.stops} aria-label="Suggested reading order">
            {path.stops.map(({ prompt, href, work }, index) => (
                <li key={href}>
                  <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <p className={styles.prompt}>{prompt}</p>
                    <h2><a href={`${href}?path=${path.slug}`}>{work.title}</a></h2>
                    <p className={styles.stopDescription}>{work.summary}</p>
                    <span className={styles.itemLabel}>{work.format}{work.detail && ` / ${work.detail}`}{work.readingMinutes && ` · About ${work.readingMinutes} min read`}</span>
                  </div>
                </li>
            ))}
          </ol>
          <nav className={styles.nextReads} aria-label="Continue reading">
            <Link href={path.continueHref}>{path.continueLabel} <span aria-hidden="true">→</span></Link>
            <Link href="/writing/">Browse all writing <span aria-hidden="true">→</span></Link>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
