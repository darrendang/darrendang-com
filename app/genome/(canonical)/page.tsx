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
      <p className={styles.lead}>The Dang Genome is a living record of family stories, ideas and decisions. It keeps what Darren Dang learned alongside the people and experiences he learned it from.</p>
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
        <p>Knowing who used a word, whom they were remembering and what they saw gives the next person room to form a judgment of their own. That freedom is central to <Link className="text-link" href="/the-way/">The Way</Link>, the philosophy behind the Genome.</p>
        <p>Dang OS, the private system behind the Genome, keeps track of sources, corrections and permission to publish. This site shares the books, letters and other work selected for readers. Private family records stay with the family.</p>
        <p>To see how a connection can help with a practical decision, <Link className="text-link" href="/dots/">follow an idea from marketing into preschool planning</Link>.</p>
      </section>

      <PracticeTakeaway theme="family-and-legacy">A word like Nghĩa carries more of a family’s life when the next person can still find the story behind it.</PracticeTakeaway>
    </InteriorPage>
  );
}
