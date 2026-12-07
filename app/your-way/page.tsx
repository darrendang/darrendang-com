import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { PracticeMap, PracticeTakeaway } from "@/components/PracticeGuide";
import styles from "@/components/EditorialPages.module.css";
import { pageMetadata } from "@/lib/seo";

const path = "/your-way/";

export const metadata = pageMetadata(path, {
  title: "Your Way and the Advice You Inherit",
  description: "How do you learn from someone you trust and still make your own choice? A family letter and a workplace story explore what it means to receive advice.",
});

export default function YourWayPage() {
  return (
    <InteriorPage path={path} eyebrow="Your Way" title="What will you do with the advice you inherit?">
      <p className={styles.lead}>Your Way takes shape in the choices you make with what others have taught you. You might keep a lesson for a lifetime, change it to fit your circumstances, or set it aside.</p>
      <PracticeMap
        path={path}
        question="How much room do we leave for someone else to choose?"
        examples={[
          {
            href: "/letters/the-way-is-not-my-way/",
            label: "At home",
            connection: "Darren hears himself say “when” about a future he imagines for his child. Changing that word to “if” lets him offer advice while leaving the decision with his child.",
          },
          {
            href: "/books/wisdom-has-no-rank/person-i-developed/",
            label: "At work",
            connection: "A new supervisor hears Darren’s difficult history with an employee, then asks for her expertise and gives her more responsibility. She takes on more than Darren expected.",
          },
        ]}
      />
      <section className={styles.section}>
        <h2>Bring one piece of advice to mind</h2>
        <p>What happened in that person’s life that made the advice worth giving? What is different in yours? You may find a reason to keep doing exactly what they taught you. You may also see a choice they never had.</p>
        <div className={styles.links}>
          <Link className="text-link" href="/use-the-way/">Try the Five Movements on a decision</Link>
          <Link className="text-link" href="/the-way-forward/">Explore the book The Way Forward</Link>
        </div>
      </section>
      <PracticeTakeaway theme="judgment-and-agency">
        You can honor what someone taught you and still reach a decision they would never have made.
      </PracticeTakeaway>
    </InteriorPage>
  );
}
