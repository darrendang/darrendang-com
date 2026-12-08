import { authorId, authorProfiles, pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";
import Image from "next/image";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { PracticeMap, PracticeTakeaway } from "@/components/PracticeGuide";

export const metadata = pageMetadata("/about/", {
  title: "About Darren and the Stories Behind The Way",
  description: "Meet Darren Dang, author and public-sector technology leader. Read how a Vietnamese word, a family dinner and a court technology pilot shaped questions he still asks.",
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
          <p>I currently serve as Chief Technology Officer at the Orange County Employees Retirement System. My career has crossed private technology, consulting, education, courts, and public pensions. Across those settings I keep coming back to the same questions. How do people make decisions? What helps someone else see a problem more clearly?</p>
          <p>I began writing because I wanted some of the thinking behind my choices to remain available to my children after the conversation ended. That became my first book, <Link className="text-link" href="/books/for-those-who-come-after-us/">For Those Who Come After Us</Link>.</p>
        </div>
      </div>
      <details className={styles.more}>
        <summary>Professional background and education</summary>
        <p>My education took me from engineering at Caltech and MIT to business at UCLA Anderson and executive education at Wharton. More than 25 years in public service have brought technology, finance and governance together in my work.</p>
        <p>Before joining OCERS, I served as Deputy Court Executive Officer and Acting Chief Data Officer at Orange County Superior Court. My work there included data infrastructure, operational reporting and the use of AI to improve access to services.</p>
        <p><a className="text-link" href="https://www.ocers.org/post/darren-dang">Official OCERS biography</a> · <Link className="text-link" href="/speaking/">Selected talks and interviews</Link> · <Link className="text-link" href="/papers/">Papers on leadership and AI</Link> · <a className="text-link" href="https://www.govciooutlookeurope.com/leadership-perspective/darren-dang-nid-2826.html">Gov CIO Outlook contribution</a></p>
      </details>
      <PracticeMap
        path="/about/"
        pageIdentity={profileIdentity}
        question="What has made me rethink a first answer?"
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
      <PracticeTakeaway theme="wisdom-and-learning">Those experiences keep teaching me to ask what I thought I knew and what I should change.</PracticeTakeaway>
    </InteriorPage>
  );
}
