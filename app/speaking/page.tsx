import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";

export const metadata = pageMetadata("/speaking/", {
  title: "Speaking",
  description: "Darren Dang speaks about human judgment, technology, learning, and public service. Explore topics, hear a public conversation, or get in touch.",
});

const talks = [
  ["Building Agency Before Agents", "What people and institutions need in place before they delegate decisions to AI.", "/papers/building-agency-before-agents/"],
  ["D.O.T.S.", "How looking past a familiar label can reveal a different way to solve a problem.", "/dots/"],
  ["From AI Experiments to Institutional Capability", "A stewardship agenda for public pension boards and executive leaders.", "/papers/from-ai-experiments-to-institutional-capability/"],
  ["Wisdom Has No Rank", "What changes when useful insight comes from someone younger, more junior, or outside the expected hierarchy.", "/books/wisdom-has-no-rank/"],
  ["Automate the Repetition. Preserve Human Judgment.", "Which work can we delegate, and which decisions still need a person?", "/ideas/automate-the-repetition-preserve-human-judgment/"],
];

export default function Speaking() {
  return (
    <InteriorPage path="/speaking/" eyebrow="Speaking" title="Speaking" wide>
      <p className={styles.lead}>Darren joins conferences, podcasts, board discussions, and professional forums for conversations about technology, human judgment, and the work of leading people.</p>
      <a className="text-link" href="mailto:dangphibang@gmail.com?subject=Speaking%20or%20professional%20inquiry">Email Darren about speaking</a>
      <section className={styles.section}>
        <h2>Speaking topics</h2>
        <ul className={styles.index}>
          {talks.map(([title, description, href]) => (
            <li key={href}><h3><Link href={href}>{title}</Link></h3><p>{description}</p></li>
          ))}
        </ul>
      </section>
      <section className={styles.section}>
        <h2>Hear a conversation</h2>
        <p>On the <em>Data Driven Leadership</em> podcast in October 2024, Darren discussed what changed for people at Orange County Superior Court when the court modernized its data practices.</p>
        <a className="text-link" href="https://resultant.com/podcasts/how-orange-county-courts-data-modernization-became-a-benchmark-of-judicial-innovation/">Listen to the episode or read the transcript</a>
      </section>
      <p className={styles.note}>Unless expressly identified as an official institutional presentation, the views shared here are Darren’s own and do not necessarily represent OCERS or any other affiliated organization.</p>
    </InteriorPage>
  );
}
