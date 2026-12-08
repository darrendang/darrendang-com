import type { ReactNode } from "react";
import Link from "next/link";
import { siteUrl } from "@/lib/seo";
import styles from "./CollectionGuide.module.css";
import { WorkIcon } from "./EditorialIcon";
import { publicationDateLabel, writingWorks } from "@/content/writing";

type WorkLink = { href: string; title: string };
export type CollectionStep = WorkLink & { label: string; connection: string; id?: string };

type GuideProps = {
  id?: string;
  question: string;
  introduction?: string;
  steps: readonly CollectionStep[];
};

export function CollectionGuide({ id, question, introduction, steps }: GuideProps) {
  return (
    <section id={id} tabIndex={id ? -1 : undefined} className={styles.guide} data-collection-guide="" aria-label={question}>
      <h2>{question}</h2>
      {introduction && <p className={styles.intro}>{introduction}</p>}
      <ol className={styles.steps} data-layout={steps.length <= 3 ? "short" : "long"} role="list">
        {steps.map(({ href, title, label, connection, id }) => {
          const work = writingWorks.find(item => item.href === href);
          return <li key={href} id={id}>
            <div className={styles.stop}>
              <div className={styles.labelRow}><WorkIcon href={href} /><span className={styles.label}>{label}</span></div>
              <h3><Link href={href}>{title}</Link></h3>
              {work?.readingMinutes && <div className={styles.readingMeta}>{work.publishedOn && <><time dateTime={work.publishedOn}>{publicationDateLabel(work.publishedOn)}</time> · </>}About {work.readingMinutes} min read</div>}
            </div>
            <p>{connection}</p>
          </li>;
        })}
      </ol>
    </section>
  );
}

type TakeawayProps = { id?: string; children: ReactNode; href: string; linkLabel: string };

export function CollectionTakeaway({ id, children, href, linkLabel }: TakeawayProps) {
  return (
    <aside id={id} tabIndex={id ? -1 : undefined} className={styles.takeaway} data-collection-takeaway="" aria-label="What connects these works">
      <p>{children}</p>
      <a href={href}>{linkLabel}</a>
    </aside>
  );
}

type CollectionMetadata = {
  path: string;
  title: string;
  description: string;
  listName?: string;
  works: readonly WorkLink[];
};

export function CollectionStructuredData({ path, title, description, listName, works }: CollectionMetadata) {
  const url = new URL(path, siteUrl).href;
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url + "#collection",
    url,
    name: title,
    description,
    isPartOf: { "@id": siteUrl + "/#website" },
    breadcrumb: { "@id": url + "#breadcrumbs" },
    mainEntity: {
      "@type": "ItemList",
      name: listName ?? title,
      itemListElement: works.map((work, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: work.title,
        url: new URL(work.href, siteUrl).href,
      })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replace(/</g, "\\u003c") }} />;
}
