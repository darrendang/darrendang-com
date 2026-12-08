import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { PracticeMap, PracticeTakeaway } from "@/components/PracticeGuide";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";

const path = "/genome/";

export const metadata = pageMetadata(path, {
  title: "The Dang Genome and the stories behind a family’s words",
  description: "The Dang Genome keeps family stories connected to their sources. Follow Nghĩa through two letters by Darren Dang and a passage from Wisdom Has No Rank.",
});

export default function GenomePage() {
  return (
    <InteriorPage path={path} eyebrow="Living family knowledge" title="The Dang Genome" titleRole="signature">
      <p className={styles.lead}>I want my children to be able to find not only what I learned, but who taught me and the experiences that changed my mind. The Dang Genome is where I preserve those connections.</p>
      <p>One thread begins with a Vietnamese word Darren wrote after his mother died. You can read the letter where he used it, the passage where he wrestled with its meaning in English, and a letter about the two people who taught it to him.</p>

      <PracticeMap path={path} question="What did Nghĩa mean in one family’s life?" examples={[
        {
          href: "/letters/me-oi/",
          label: "In a son’s letter",
          connection: "Nghĩa was one of five words Darren chose to remember what his parents had taught him. In the letter to his mother, he recalls how she cared for relatives and friends.",
        },
        {
          href: "/books/wisdom-has-no-rank/the-word-english-could-not-hold/",
          label: "Between two languages",
          connection: "Darren tried words like duty and loyalty. Each captured part of what he meant by Nghĩa. For him, honoring his mother meant living out what she taught him as he raised his own children.",
        },
        {
          href: "/letters/bo-me/",
          label: "In his parents’ lives",
          connection: "Two photographs show his parents when they were young and later in life. In the letter beside them, Darren recalls seeing Nghĩa in the way his parents treated people beyond their household as family.",
        },
      ]} />

      <section className={styles.section} aria-labelledby="genome-purpose-title">
        <h2 id="genome-purpose-title">Why keep a lesson with its source?</h2>
        <p>Knowing where a lesson came from helps someone decide whether it still applies to their own life.</p>
        <p>The record itself is private. The books, letters and other work on this site are selected for public reading. The private records behind them are not part of this website.</p>
        <p><Link className="text-link" href="/the-way/">The Way</Link> · <Link className="text-link" href="/dots/">An example from my work</Link></p>
      </section>

      <PracticeTakeaway theme="family-and-legacy">A word like Nghĩa carries more of a family’s life when the next person can still find the story behind it.</PracticeTakeaway>
    </InteriorPage>
  );
}
