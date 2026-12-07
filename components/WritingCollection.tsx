import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { WritingIndex } from "@/components/WritingIndex";
import { writingWorks, type WritingFormat } from "@/content/writing";
import styles from "./Discovery.module.css";

type CollectionProps = {
  path: string;
  title: string;
  introduction: string;
  format?: WritingFormat;
};

export function WritingCollection({ path, title, introduction, format }: CollectionProps) {
  const works = format ? writingWorks.filter((work) => work.format === format) : writingWorks;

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
          <WritingIndex works={works} format={format} />
          {format && <Link className={styles.returnLink} href="/writing/">Browse all writing <span aria-hidden="true">→</span></Link>}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
