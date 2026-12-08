import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { readingPaths } from "@/content/reading-paths";
import { writingWorks } from "@/content/writing";
import styles from "./home.module.css";

const selections = [
  {
    href: "/books/wisdom-has-no-rank/",
    label: "New in print",
    description: "My daughter corrected a story I was about to tell about myself. That moment opens a book about learning from people we least expect.",
  },
  {
    href: "/papers/leadership-as-an-anchor-amid-change/",
    label: "Leadership essay",
    description: "Three questions to ask someone on your team when their work is changing.",
  },
  {
    href: "/letters/bo-oi/",
    label: "Family letter & song",
    description: "Twenty-five years after writing to my father, I return to the promises I made.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.home}>
        <section className={styles.intro} aria-labelledby="home-title">
          <div className={styles.eyeline}>Author, father &amp; technology leader</div>
          <h1 id="home-title">What is worth <em>passing forward?</em></h1>
          <div className={styles.introBody}>
            <p>I’m Darren Dang. I began writing for my children. Someday they might want to know why I made a choice, what I got wrong, or who taught me to see it differently.</p>
            <p>Those stories led me to questions I also face at work: how we learn, make difficult decisions, and help other people go farther than we have.</p>
            <Link className={styles.inlineLink} href="/about/">More about me <span aria-hidden="true">→</span></Link>
          </div>
          <div className={styles.portrait}>
            <Image src="/images/darren-headshot.webp" alt="Darren Dang" width={1200} height={1800}
              sizes="(max-width: 360px) 76px, (max-width: 640px) 104px, (max-width: 1000px) 33vw, 370px" priority />
          </div>
        </section>

        <section className={styles.paths} aria-labelledby="choose-a-path">
          <div className={styles.inner}>
            <h2 className={styles.pathsTitle} id="choose-a-path">Choose a reading path</h2>
            <div className={styles.pathGrid}>
              {readingPaths.map(path => (
                <Link key={path.slug} href={`/reading-paths/${path.slug}/`} className={styles.path}>
                  <div>
                    <h3>{path.title}</h3>
                    <p>{path.question}</p>
                  </div>
                  <span className={styles.arrowCircle} aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.selections} aria-labelledby="recommended">
          <div className={styles.selectionHead}>
            <h2 id="recommended">From my writing</h2>
            <Link className={styles.inlineLink} href="/writing/">Browse all writing <span aria-hidden="true">→</span></Link>
          </div>
          <div className={styles.selectionsGrid}>
            {selections.map(({ href, label, description }, index) => {
              const work = writingWorks.find(item => item.href === href);
              if (!work) throw new Error(`Unknown homepage selection: ${href}`);
              return (
                <Link href={href} key={href} className={index === 0 ? styles.bookPick : styles.pick}>
                  {index === 0 && <Image src="/images/wisdom-has-no-rank-cover.webp"
                    width={360} height={540} unoptimized alt="" />}
                  <div>
                    <span className={styles.label}>{label}</span>
                    <h3>{work.title}</h3>
                    <p>{description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
