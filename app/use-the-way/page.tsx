import { Fragment } from "react";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { PracticeMap, PracticeTakeaway } from "@/components/PracticeGuide";
import styles from "@/components/EditorialPages.module.css";
import { pageMetadata } from "@/lib/seo";

const path = "/use-the-way/";

export const metadata = pageMetadata(path, {
  title: "Use the Five Movements of The Way",
  description: "Try the Five Movements on a familiar choice. When two people remember the same event differently, how do you decide what to put on the page?",
});

const movements = [
  { name: "Receive", question: "What am I carrying into this?", prompt: "Start with the detail you remember best. What did you see or hear?" },
  { name: "Examine", question: "What might I be wrong or uncertain about?", prompt: "Could what you usually did be shaping your memory of that particular day?" },
  { name: "Connect", question: "Who or what am I not seeing?", prompt: "Listen to the person across the table. What could they see from their seat that you missed from yours?" },
  { name: "Practice", question: "What is the next responsible action—or non-action?", prompt: "You might write the two accounts side by side, ask for another conversation, or choose to keep the story private." },
  { name: "Pass Forward", question: "What will this leave behind?", prompt: "If someone reads your account years from now, how will they know where your memories differed?" },
];

export default function UseTheWayPage() {
  return (
    <InteriorPage path={path} eyebrow="Use The Way" title="Five questions to bring to a decision">
      <p className={styles.lead}>When I am working through a difficult choice, I find it useful to revisit what I know, what I might have missed and who else can help me see it differently. These five questions are an optional way to do that, not a prescribed sequence.</p>
      <section className={styles.section}>
        <h2>One dinner, two memories</h2>
        <p>Darren remembered following his daughter’s rule about phones at dinner. Madison remembered him putting his phone down and picking it up again. Imagine you are writing a family story and someone remembers it differently. What belongs on the page?</p>
        <dl className={styles.cycle}>
          {movements.map(({ name, question, prompt }) => (
            <Fragment key={name}>
              <dt>{name}</dt>
              <dd><strong>{question}</strong><br />{prompt}</dd>
            </Fragment>
          ))}
        </dl>
      </section>
      <PracticeMap
        path={path}
        question="What changes when you check your first account?"
        examples={[
          {
            href: "/books/wisdom-has-no-rank/prologue-excerpt/",
            label: "Read the conversation",
            connection: "Darren kept Madison’s correction in the book. The excerpt lets you hear what she said and why he chose to include it.",
          },
          {
            href: "/papers/critical-thinking-is-king/",
            label: "Try the question at work",
            connection: "The essay imagines a manager considering staffing cuts after transaction counts fall. What if the remaining cases take longer to handle?",
          },
        ]}
      />
      <div className={styles.links}>
        <Link className="text-link" href="/your-way/">Reflect on a choice of your own</Link>
        <Link className="text-link" href="/the-way/">Read about the philosophy behind the practice</Link>
      </div>
      <PracticeTakeaway theme="wisdom-and-learning">
        What you pass forward can be more honest when it includes the part someone else remembers differently.
      </PracticeTakeaway>
    </InteriorPage>
  );
}
