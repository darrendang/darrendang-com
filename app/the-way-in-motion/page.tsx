import { Fragment } from "react";
import { InteriorPage } from "@/components/InteriorPage";
import { PracticeMap, PracticeTakeaway } from "@/components/PracticeGuide";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";

const path = "/the-way-in-motion/";
const questions = [
  ["Context", "Who faced the problem, and what did they need?"],
  ["Intervention", "What did someone actually try?"],
  ["Observed Change", "What happened, and who experienced it?"],
  ["Evidence & Limits", "What did the team measure? What could it still have missed?"],
  ["Interpretation", "Which conclusion can that evidence support?"],
];

export const metadata = pageMetadata(path, {
  title: "The Way in Motion and the evidence behind an idea",
  description: "Examine what an experiment can show through a court technology excerpt and a paper on pension service. Explore how The Way in Motion approaches case evidence.",
});

export default function TheWayInMotionPage() {
  return (
    <InteriorPage path={path} eyebrow="The Way in Motion" title="What did the test actually show?">
      <p className={styles.lead}>A court tried software to recognize documents. It fell short of the threshold the team needed. How much does that tell us about the technology, the particular documents or the way the test was run?</p>
      <p>These readings look at what happens when an idea meets real evidence. The court example is a published book excerpt; the pension example is hypothetical. No standalone case study has been published here.</p>

      <PracticeMap path={path} question="Where does the evidence end?" examples={[
        { href: "/books/dots/what-did-reality-actually-say/", label: "A book excerpt about a pilot", connection: "In the court pilot, the team could say how its particular setup performed on its documents. Read how Darren separates that finding from a broader claim about document recognition." },
        { href: "/papers/staying-in-sync/", label: "A paper with a hypothetical example", connection: "Suppose a pension office can draft 100 replies a day and check 40. Counting drafts tells you little about how long a member waits for a verified answer." },
      ]} />

      <section className={styles.section}>
        <h2>When you want to look more closely</h2>
        <dl className={styles.cycle}>
          {questions.map(([name, question]) => <Fragment key={name}><dt>{name}</dt><dd>{question}</dd></Fragment>)}
        </dl>
        <p>A case is ready for publication when its sources, observations and limitations have been reviewed and the account can be shared with due care for the people involved.</p>
      </section>

      <PracticeTakeaway theme="judgment-and-agency">A pilot result becomes useful when you can say exactly what you learned and which decision it can support.</PracticeTakeaway>
    </InteriorPage>
  );
}
