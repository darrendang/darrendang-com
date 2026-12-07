import Link from "next/link";
import { notFound } from "next/navigation";
import { InteriorPage } from "@/components/InteriorPage";
import { CollectionGuide, CollectionStructuredData, CollectionTakeaway } from "@/components/CollectionGuide";
import { themePagePath, writingThemes } from "@/content/writing-themes";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";

type Props = { params: Promise<{ theme: string }> };

export function generateStaticParams() {
  return writingThemes.map(({ id }) => ({ theme: id }));
}

function getTheme(id: string) {
  const theme = writingThemes.find((item) => item.id === id);
  if (!theme) notFound();
  return theme;
}

export async function generateMetadata({ params }: Props) {
  const theme = getTheme((await params).theme);
  return pageMetadata(themePagePath(theme.id), {
    title: theme.searchTitle,
    description: theme.answer,
  });
}

export default async function ThemePage({ params }: Props) {
  const theme = getTheme((await params).theme);
  const path = themePagePath(theme.id);
  const bridge = getTheme(theme.bridge.themeId);
  const steps = theme.steps.map(({ work, label, connection }) => ({
    href: work.href, title: work.title, label, connection,
  }));
  const works = [...theme.steps.map(({ work }) => work), ...theme.furtherWorks];

  return (
    <InteriorPage path={path} eyebrow="Writing by theme" title={theme.searchTitle} wide>
      <p className={styles.lead} data-theme-answer="">{theme.answer}</p>
      <p>{theme.context}</p>
      <CollectionGuide id="reading-map" question={theme.question} steps={steps} />
      <section className={styles.section} aria-labelledby="more-reading">
        <h2 id="more-reading">Continue exploring {theme.title.toLowerCase()}</h2>
        <ul className={styles.index} data-theme-catalog="">
          {theme.furtherWorks.map((work) => (
            <li key={work.href}>
              <div>
                <span className={styles.note}>{work.format}</span>
                <h3><Link href={work.href}>{work.title}</Link></h3>
              </div>
              <p>{work.summary}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.section} aria-labelledby="another-theme">
        <h2 id="another-theme">Where this thinking connects</h2>
        <p>{theme.bridge.explanation}</p>
        <Link className="text-link" data-theme-bridge="" href={themePagePath(bridge.id)}>{bridge.searchTitle}</Link>
      </section>
      <CollectionTakeaway id="takeaway" href={`/writing/#${theme.id}`} linkLabel="Return to the Writing map">
        {theme.takeaway}
      </CollectionTakeaway>
      <CollectionStructuredData path={path} title={theme.searchTitle} description={theme.answer}
        listName={theme.question} works={works} />
    </InteriorPage>
  );
}
