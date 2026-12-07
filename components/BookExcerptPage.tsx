import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { writingConnectionFor } from "@/content/writing-connections";

type BookExcerptPageProps = {
  eyebrow: string;
  title: string;
  dek: string;
  ending: string;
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
    <InteriorPage path={path} eyebrow={eyebrow} title={title} closingLine={connection ? ending : undefined}>
      <div className={showCompanion ? "excerpt-back book-detail-actions" : "excerpt-back"}>
        <Link className="text-link" href={bookHref}>← {bookLabel}</Link>
        {showCompanion && <Link className="text-link" href={secondaryHref}>{secondaryLabel}</Link>}
      </div>
      <p className="excerpt-dek">{dek}</p>
      <article className="book-excerpt">{children}</article>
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
