import { Fragment } from "react";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";

const cycle = [
  ["Learn", "Receive experience, perspective, and what came before."],
  ["Know", "Reflect deeply enough to form judgment while remaining revisable."],
  ["Discover", "Widen the frame beyond what is already visible or familiar."],
  ["Create", "Turn possibility into something that can meet reality."],
  ["Transmit", "Pass forward what is worth carrying so others can begin farther ahead."],
];

export const metadata = pageMetadata("/the-way/", {
  title: "The Way",
  description: "The Way is Darren Dang’s name for a way of learning from what we inherit, testing it against experience, and passing it forward.",
});

export default function TheWayPage() {
  return (
    <InteriorPage path="/the-way/" eyebrow="The Way" title="A stronger starting point. The freedom to go farther.">
      <p className={styles.lead}>I began with stories I wanted my children to have. As I wrote, I could see a pattern in how I learned from my parents, my work, my mistakes, and my children themselves. I call that pattern The Way.</p>
      <p>Each generation inherits some hard-earned wisdom. What you receive can help you find your footing. You still get to decide what fits your life, what needs to change, and what you will add for the people who follow you.</p>
      <div className={styles.links}>
        <Link className="text-link" href="/books/for-those-who-come-after-us/prologue/">Read where the books began</Link>
        <Link className="text-link" href="/your-way/">Find Your Way</Link>
      </div>
      <section className={styles.section}>
        <h2>How the learning continues</h2>
        <dl className={styles.cycle}>
          {cycle.map(([title, description]) => <Fragment key={title}><dt>{title}</dt><dd>{description}</dd></Fragment>)}
        </dl>
        <Link className="text-link" href="/use-the-way/">Try the Five Movements</Link>
      </section>
      <section className={styles.section}>
        <h2>Where to go next</h2>
        <ul className={styles.index}>
          <li><h3><Link href="/the-way-forward/">The Way Forward</Link></h3><p>A book that turns the question toward your own life.</p></li>
          <li><h3><Link href="/the-way/music/">The Way in Music</Link></h3><p>Hear how different languages and cultures give the same inheritance a voice of their own.</p></li>
          <li><h3><Link href="/the-way/constitution/">The Constitution of The Way</Link></h3><p>The principles behind the work, including agency, teachability, and discovery.</p></li>
          <li><h3><Link href="/genome/">The Dang Genome</Link></h3><p>How the stories, ideas, and sources behind the work connect.</p></li>
        </ul>
      </section>
    </InteriorPage>
  );
}
