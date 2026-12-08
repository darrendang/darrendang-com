import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CollectionStructuredData, CollectionTakeaway } from "@/components/CollectionGuide";
import { ReadingFragmentLink } from "@/components/ReadingFragmentLink";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { WritingIndex } from "@/components/WritingIndex";
import { writingWorks, type WritingFormat } from "@/content/writing";
import styles from "./Discovery.module.css";
import collection from "./WritingCollection.module.css";

type CollectionProps = {
  path: string;
  title: string;
  description: string;
  introduction: string;
  format: Extract<WritingFormat, "Letter" | "Paper">;
  children: ReactNode;
  takeaway: string;
  themeHref: string;
  themeLabel: string;
};

export function WritingCollection({
  path, title, description, introduction, format, children, takeaway, themeHref, themeLabel,
}: CollectionProps) {
  const works = writingWorks.filter((work) => work.format === format);
  const orderedTitles = [...works].sort((a, b) => a.title.localeCompare(b.title, "en"));
  const plural = format === "Letter" ? "letters" : "papers";
  const catalog = (
    <section className={collection.catalog} id="catalog" aria-labelledby="catalog-heading" tabIndex={-1}>
            <h2 id="catalog-heading">All {plural}</h2>
            <WritingIndex works={works} format={format} compact />
    </section>
  );

  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.page}>
        <div className={styles.inner}>
          <Breadcrumbs path={path} title={title} tone="paper" />
          <header className={styles.intro}>
            <h1>{title}</h1>
            <p>{introduction}</p>
          </header>
          <ReadingFragmentLink className={collection.jump} href="#catalog">
            Browse all {plural} <span aria-hidden="true">↓</span>
          </ReadingFragmentLink>
          {format === "Letter" && catalog}
          {children}
          {format !== "Letter" && catalog}

          <CollectionTakeaway href={themeHref} linkLabel={themeLabel}>{takeaway}</CollectionTakeaway>
        </div>
        <CollectionStructuredData path={path} title={title} description={description} works={orderedTitles} />
      </main>
      <SiteFooter />
    </>
  );
}
