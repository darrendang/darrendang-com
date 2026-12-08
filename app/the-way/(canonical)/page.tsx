import { Fragment } from "react";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { PracticeMap, PracticeTakeaway } from "@/components/PracticeGuide";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";

const path = "/the-way/";

const cycle = [
  ["Learn", "Receive experience, perspective, and what came before."],
  ["Know", "Reflect deeply enough to form judgment while remaining revisable."],
  ["Discover", "Widen the frame beyond what is already visible or familiar."],
  ["Create", "Turn possibility into something that can meet reality."],
  ["Transmit", "Pass forward what is worth carrying so others can begin farther ahead."],
];

const guides = [
  { href: "/your-way/", title: "Your Way", question: "Which part of someone else’s advice belongs in my life?" },
  { href: "/use-the-way/", title: "Use the Five Movements", question: "What can I ask myself before I make a choice?" },
  { href: "/dots/", title: "The D.O.T.S. method", question: "Who outside my field has faced a problem like this?" },
  { href: "/the-way-in-motion/", title: "The Way in Motion", question: "How do I tell what an example actually shows?" },
];

export const metadata = pageMetadata(path, {
  title: "What Is The Way? Learning From What We Inherit",
  description: "Darren Dang introduces The Way through a mother’s words, a daughter’s correction, and a letter to the next generation. Find a question to try in your own life.",
});

export default function TheWayPage() {
  return (
    <InteriorPage path={path} eyebrow="The Way" title="A thought that grew out of my life">
      <p className={styles.lead}>I began with stories I wanted my children to have. As I wrote, I could see a pattern in how I learned from my parents, my work, my mistakes, and my children themselves. I call that pattern The Way.</p>
      <p>My parents gave me more than I understood when I was young. Becoming a father made me appreciate that in a different way. I hope my children can draw on what I learned without feeling they have to make the same choices I did.</p>
      <PracticeMap path={path} question="What happens to a lesson as it passes through a family?" examples={[
        { href: "/letters/me-oi/", label: "From a mother to a son", connection: "After his mother died, Darren wrote down five Vietnamese words. Raising children of his own changed what he heard in them." },
        { href: "/books/wisdom-has-no-rank/prologue-excerpt/", label: "From a daughter to a father", connection: "Darren remembered honoring the family rule about phones at dinner. His daughter remembered him picking his phone back up." },
        { href: "/letters/know-where-you-came-from-then-keep-going/", label: "To the next generation", connection: "Rereading the letters he wrote in grief, Darren kept his younger self’s words and left his children room to decide what to carry forward." },
      ]} />
      <details className={styles.more}>
        <summary>Other ways to explore these ideas</summary>
        <ul className={styles.index}>
          {guides.map(({ href, title, question }) => (
            <li key={href}><h3><Link href={href}>{title}</Link></h3><p>{question}</p></li>
          ))}
        </ul>
      </details>
      <details className={styles.more}>
        <summary>The learning cycle and the sources behind The Way</summary>
        <p>The learning cycle describes how an experience can become something another person can use.</p>
        <dl className={styles.cycle}>
          {cycle.map(([title, description]) => <Fragment key={title}><dt>{title}</dt><dd>{description}</dd></Fragment>)}
        </dl>
        <ul>
          <li><Link href="/books/for-those-who-come-after-us/prologue/">When You Need Me</Link> opens the first book with a father’s reason for writing.</li>
          <li><Link href="/the-way-forward/">The Way Forward</Link> turns the question toward your own life.</li>
          <li><Link href="/the-way/music/">The Way in Music</Link> lets you hear how different languages carry the same inheritance.</li>
          <li><Link href="/the-way/constitution/">The Constitution of The Way</Link> sets out the principles behind the work.</li>
          <li><Link href="/genome/">The Dang Genome</Link> explains how the stories, ideas, and sources connect.</li>
        </ul>
      </details>
      <PracticeTakeaway theme="family-and-legacy">Leave those who come after a stronger starting point and the freedom to go farther.</PracticeTakeaway>
    </InteriorPage>
  );
}
