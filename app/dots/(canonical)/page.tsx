import { Fragment } from "react";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { PracticeMap, PracticeTakeaway } from "@/components/PracticeGuide";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";

const path = "/dots/";
const moves = [
  ["Deconstruct", "What decision are you trying to make underneath the label you gave the problem?"],
  ["Observe", "Who has to make that kind of decision often enough to have learned something about it?"],
  ["Transfer", "Which part of their approach could travel, and where does the resemblance end?"],
  ["Synthesize", "What would you have to change for it to serve the people in your situation?"],
];

export const metadata = pageMetadata(path, {
  title: "D.O.T.S. and finding ideas across fields",
  description: "See how Darren Dang uses D.O.T.S. to borrow ideas across fields, from marketing and preschool planning to investing and technology decisions.",
});

export default function DotsPage() {
  return (
    <InteriorPage path={path} eyebrow="D.O.T.S." title="Who else has had to solve a problem like yours?">
      <p className={styles.lead}>Preschool planners had to weigh the length of the school day against how many children they could serve. A way to compare choices turned up in a marketing class.</p>
      <p>D.O.T.S. is Darren Dang’s method for looking across fields. Start with the decision in front of you, find someone who faces a similar tradeoff, and ask what you can use in your own setting.</p>

      <PracticeMap path={path} question="How does an idea earn its place in a different field?" examples={[
        { href: "/books/dots/the-idea-that-did-not-belong/", label: "Borrow a tool", connection: "Marketing offered a way to compare bundles of choices. The planners had to adapt it to public funding, neighborhood access and children’s needs." },
        { href: "/books/dots/who-has-no-choice-but-to-be-good-at-this/", label: "Recognize the same decision", connection: "Investors and technology leaders both commit scarce resources under uncertainty. What do investors check after making a commitment?" },
        { href: "/papers/from-ai-experiments-to-institutional-capability/", label: "Decide what deserves support", connection: "A pension board weighing an AI pilot has its own obligations. The decision includes what will improve for members and who will answer for the service." },
      ]} />

      <section className={styles.section}>
        <h2>The four moves of D.O.T.S.</h2>
        <dl className={styles.cycle}>
          {moves.map(([name, question]) => <Fragment key={name}><dt>{name}</dt><dd>{question}</dd></Fragment>)}
        </dl>
        <p><strong>CREATE</strong> follows the four moves. Put the adapted idea into a decision, a design or a practice, then see what happens when people use it.</p>
        <p>The method can help with <em>Connect</em>, one of the <Link className="text-link" href="/use-the-way/">Five Movements</Link> in <Link className="text-link" href="/the-way/">The Way</Link>. The public introduction starts with <Link className="text-link" href="/ideas/collect-dots-connect-dots-create-something-new/">Collect Dots. Connect Dots. Create Something New.</Link> The <Link className="text-link" href="/books/dots/">D.O.T.S. book</Link> develops the method through stories.</p>
      </section>

      <PracticeTakeaway theme="connection-and-creation">An idea borrowed from another field earns its place when it helps the people who have to live with your decision.</PracticeTakeaway>
    </InteriorPage>
  );
}
