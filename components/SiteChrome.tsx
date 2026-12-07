import Link from "next/link";
import { Suspense } from "react";
import { ReadingPathContinuation } from "@/components/ReadingPathContinuation";
import { ListeningLayer } from "@/components/ListeningLayer";
import { SiteNavigation } from "@/components/SiteNavigation";
import { readingPaths } from "@/content/reading-paths";
import styles from "./SiteChrome.module.css";

export function SiteHeader() {
  return (
    <header className={styles.masthead}>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label="Darren Dang home">Darren Dang</Link>
        <SiteNavigation />
      </div>
    </header>
  );
}

const journeyLinks = readingPaths.map((path) => ({
  slug: path.slug,
  title: path.title,
  steps: path.stops.map(({ href, work }) => ({ href, title: work.title })),
  continueHref: path.continueHref,
  continueLabel: path.continueLabel,
}));

export function SiteFooter() {
  return (
    <>
      <Suspense fallback={null}><ReadingPathContinuation paths={journeyLinks} /></Suspense>
      <ListeningLayer />
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <Link href="/" className={styles.footerBrand}>Darren Dang</Link>
            <nav className={styles.footerGroup} aria-label="Reading paths">
              <h2>Reading paths</h2>
              {readingPaths.map(({ slug, title }) => (
                <Link key={slug} href={`/reading-paths/${slug}/`}>{title}</Link>
              ))}
            </nav>
            <nav className={styles.footerGroup} aria-label="Publications">
              <h2>Browse</h2>
              <Link href="/books/">Books</Link>
              <Link href="/letters/">Letters</Link>
              <Link href="/papers/">Papers</Link>
            </nav>
            <nav className={styles.footerGroup} aria-label="About and contact">
              <h2>About</h2>
              <Link href="/about/">About Darren</Link>
              <Link href="/speaking/">Speaking</Link>
              <Link href="/connect/">Contact</Link>
            </nav>
          </div>
          <div className={styles.finePrint}>
            <p>© Darren Dang. Views expressed here are my own.</p>
            <nav aria-label="Site information">
              <Link href="/independence/">Independence</Link>
              <Link href="/privacy/">Privacy</Link>
              <Link href="/accessibility/">Accessibility</Link>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
