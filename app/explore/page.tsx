import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { readingPaths } from "@/content/reading-paths";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";

export const metadata = pageMetadata("/explore/", {
  title: "Reading paths",
  description: "Choose a reading path through Darren Dang’s work on leadership and business, or on family, learning, and personal discovery.",
});

export default function ExplorePage() {
  return (
    <InteriorPage path="/explore/" eyebrow="Reading paths" title="Choose a reading path" wide>
      <div className={styles.cards}>
        {readingPaths.map((path) => (
          <Link key={path.slug} href={`/reading-paths/${path.slug}/`}>
            <h2>{path.title}</h2>
            <p>{path.question}</p>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
      <div className={styles.links}>
        <Link className="text-link" href="/writing/">Browse all writing</Link>
        <Link className="text-link" href="/books/">Browse the books</Link>
      </div>
    </InteriorPage>
  );
}
