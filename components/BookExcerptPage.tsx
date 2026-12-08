import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { writingConnectionFor } from "@/content/writing-connections";
import { RelatedReading } from "@/components/RelatedReading";

type BookExcerptPageProps = {
  eyebrow: string;
  title: string;
  dek: string;
  ending: string;
  sourceNote?: string;
  children: React.ReactNode;
  bookHref?: string;
  bookLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  path?: string;
};

export function BookExcerptPage({
  eyebrow,
  title,
  dek,
  ending,
  sourceNote,
  children,
  bookHref = "/books/for-those-who-come-after-us/",
  bookLabel = "For Those Who Come After Us",
  secondaryHref = "/ideas/",
  secondaryLabel = "Explore the Ideas →",
  path,
}: BookExcerptPageProps) {
  const connection = path ? writingConnectionFor(path) : undefined;
  const showCompanion = connection && secondaryHref !== connection.work.href
    && secondaryHref !== bookHref && secondaryHref !== "/ideas/" && secondaryHref !== "/books/";
  return (
    <InteriorPage path={path} eyebrow={eyebrow} title={title} closingLine={connection ? "" : undefined}>
      <div className="excerpt-back">
        <Link className="text-link" href={bookHref}>← {bookLabel}</Link>
      </div>
      <p className="excerpt-dek">{dek}</p>
      <article className="book-excerpt" data-book-excerpt="">{children}</article>
      {sourceNote && <p className="note" data-excerpt-source-note="">{sourceNote}</p>}
      {showCompanion && path && <RelatedReading sourcePath={path} works={[{ title: secondaryLabel.replace(/\s*→$/, ""), href: secondaryHref }]} />}
      {!connection && (
        <section className="excerpt-cta" aria-label="Continue reading">
          <div className="excerpt-star">✦</div>
          <h2>Continue the journey.</h2>
          <p>{ending}</p>
          <div className="book-detail-actions">
            <Link className="button button-light" href={bookHref}>Explore the Book</Link>
            <Link className="text-link" href={secondaryHref}>{secondaryLabel}</Link>
          </div>
        </section>
      )}
    </InteriorPage>
  );
}
