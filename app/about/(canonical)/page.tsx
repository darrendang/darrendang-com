import { authorId, authorProfiles, pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";
import Image from "next/image";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { PracticeMap, PracticeTakeaway } from "@/components/PracticeGuide";

export const metadata = pageMetadata("/about/", {
  title: "About Darren Dang | Author and Public Service Leader",
  description: "Meet Darren Dang, an author and public-sector technology leader whose experience spans technology, finance, education, courts and public pensions.",
});

const profileIdentity = {
  "@type": "ProfilePage",
  "@id": "https://darrendang.com/about/#profile",
  name: "About Darren Dang",
  mainEntity: {
    "@type": "Person",
    "@id": authorId,
    name: "Darren Dang",
    url: "https://darrendang.com/",
    image: "https://darrendang.com/images/darren-headshot.webp",
    sameAs: authorProfiles,
  },
};

export default function About() {
  return (
    <InteriorPage path="/about/" eyebrow="A life between worlds" title="Darren Dang" titleRole="signature" wide>
      <div className={styles.introGrid}>
        <Image src="/images/darren-headshot.webp" width={360} height={540} alt="Darren Dang" priority
          sizes="(max-width: 640px) 240px, (max-width: 1000px) 30vw, 335px" />
        <div className={styles.prose}>
          <p className={styles.lead}>Much of my life has taken me between Vietnam and America, engineering and business, technology and public service. Becoming a husband and father changed how I understood what my parents had given me.</p>
          <p>My work has taken me through private technology, consulting, education, courts and public pensions. I now serve as Chief Technology Officer at the Orange County Employees Retirement System (OCERS). What interests me most is how we can help people do their work better and serve others more effectively.</p>
          <p>For much of my career that has meant making information easier to use. AI has widened that question: how can technology help us build people&apos;s judgment and capability, rather than simply do more work for them?</p>
          <p>I began writing because I wanted some of the thinking behind my choices to remain available to my children after the conversation ended. That became my first book, <Link className="text-link" href="/books/for-those-who-come-after-us/">For Those Who Come After Us</Link>.</p>
        </div>
      </div>
      <section className={styles.section} aria-labelledby="professional-background">
        <h2 id="professional-background">My work in public service</h2>
        <p>My education took me from engineering at Caltech and MIT to business at UCLA Anderson and executive education at Wharton. Over 25 years of leadership have brought technology, finance and governance together in my work.</p>
        <p>Before OCERS, I served as Deputy Court Executive Officer and Acting Chief Data Officer at Orange County Superior Court. My work there included data infrastructure, operational reporting and AI-assisted services. At OCERS my responsibilities include technology strategy, pension administration modernization, automation, analytics and cybersecurity.</p>
        <p>At the Court, we brought information from separate case management systems into a shared view. During the pandemic, that helped us see which cases needed attention and what staff and resources were available to serve the public. I describe that experience in a <a className="text-link" href="https://resultant.com/podcasts/how-orange-county-courts-data-modernization-became-a-benchmark-of-judicial-innovation/">2024 conversation about court modernization</a>.</p>
        <nav className={styles.links} aria-label="Professional background and work">
          <a className="text-link" href="https://www.ocers.org/post/darren-dang">Official OCERS biography</a>
          <Link className="text-link" href="/papers/">Read my papers</Link>
          <Link className="text-link" href="/speaking/">Talks and interviews</Link>
        </nav>
      </section>
      <PracticeMap
        path="/about/"
        pageIdentity={profileIdentity}
        question="A few experiences that changed how I think"
        examples={[
          {
            href: "/books/wisdom-has-no-rank/the-word-english-could-not-hold/",
            label: "In my parents’ language",
            connection: "When I wrote to my mother, I looked for an English word first. Nghĩa came closest to what it meant to honor her through the way I lived.",
          },
          {
            href: "/books/wisdom-has-no-rank/prologue-excerpt/",
            label: "At our dinner table",
            connection: "I remembered following Madison’s rule about phones at dinner. She remembered me picking mine back up. I kept her account in the book.",
          },
          {
            href: "/books/dots/what-did-reality-actually-say/",
            label: "At the court",
            connection: "Our document recognition pilot fell short. The result told us how the software handled the documents we tested. How far could we take that conclusion?",
          },
        ]}
      />
      <nav className={styles.links} aria-label="Choose a reading path">
        <Link className="text-link" href="/reading-paths/leadership/">Read about leadership and business</Link>
        <Link className="text-link" href="/reading-paths/personal-discovery/">Read about family and personal discovery</Link>
      </nav>
      <p className={styles.note}>The views expressed here are my own and do not necessarily represent OCERS or any other institution with which I am affiliated.</p>
      <PracticeTakeaway theme="wisdom-and-learning">Much of what I know came from people who helped me see something differently.</PracticeTakeaway>
    </InteriorPage>
  );
}
