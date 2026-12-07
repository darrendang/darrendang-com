import type { ReactNode } from "react";
import { writingWorks } from "@/content/writing";
import { writingThemes } from "@/content/writing-themes";
import { siteUrl } from "@/lib/seo";
import { CollectionGuide, CollectionTakeaway } from "./CollectionGuide";

type Example = { href: string; label: string; connection: string };

export function PracticeMap({ path, question, examples, pageIdentity }: {
  path: string; question: string; examples: readonly Example[];
  pageIdentity?: { "@type": string; "@id": string };
}) {
  const steps = examples.map((example) => {
    const work = writingWorks.find((entry) => entry.href === example.href);
    if (!work) throw new Error(`Unknown example on ${path}: ${example.href}`);
    return { ...example, title: work.title };
  });
  const url = new URL(path, siteUrl).href;
  const list = {
    "@type": "ItemList",
    "@id": url + "#reading-map",
    name: question,
    itemListElement: steps.map(({ title, href, connection }, index) => ({
      "@type": "ListItem", position: index + 1, name: title, description: connection, url: new URL(href, siteUrl).href,
    })),
  };
  const data = {
    "@context": "https://schema.org",
    ...(pageIdentity ?? { "@type": "WebPage", "@id": url }),
    url,
    isPartOf: { "@id": siteUrl + "/#website" },
    mentions: list,
    relatedLink: list.itemListElement.map((item) => item.url),
  };
  return (
    <>
      <CollectionGuide id="reading-map" question={question} steps={steps} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
    </>
  );
}

export function PracticeTakeaway({ theme, children }: { theme: string; children: ReactNode }) {
  const entry = writingThemes.find(({ id }) => id === theme);
  if (!entry) throw new Error(`Unknown theme in a practice guide: ${theme}`);
  return (
    <CollectionTakeaway id="takeaway" href={`/writing/#${entry.id}`} linkLabel={`Explore the ${entry.title} reading map`}>
      {children}
    </CollectionTakeaway>
  );
}
