import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WritingTakeaway } from "@/components/WritingTakeaway";
import styles from "./InteriorPage.module.css";

type InteriorPageProps = {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  wide?: boolean;
  titleRole?: "editorial" | "signature";
  path?: string;
  closingLine?: string;
};

export function InteriorPage({ eyebrow, title, children, wide = false, titleRole = "editorial", path, closingLine }: InteriorPageProps) {
  const frame = wide ? styles.wide : styles.narrow;

  return (
    <>
      <SiteHeader />
      <main id="main">
        <header className={styles.intro}>
          <div className={frame}>
            {path && <Breadcrumbs path={path} title={title} tone="paper" />}
            {eyebrow !== title && <p className={styles.eyebrow}>{eyebrow}</p>}
            <h1 className={titleRole === "signature" ? "type-signature signature-heading" : "type-editorial"}>{title}</h1>
          </div>
        </header>
        <div className={`${styles.body} ${frame} reading${wide ? " reading-wide" : ""}`}>
          {children}
          {path && <WritingTakeaway path={path} closingLine={closingLine} />}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
