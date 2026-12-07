import { authorId, authorProfiles, pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";
import Image from "next/image";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";

export const metadata = pageMetadata("/about/", {
  title: "About Darren",
  description: "About Darren Dang: family, Vietnamese-American experience, technology, public service, systems thinking, books, and the lived experiences behind The Way.",
});

const profileStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://darrendang.com/about/#profile",
  url: "https://darrendang.com/about/",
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
    <InteriorPage path="/about/" eyebrow="About Darren" title="A life between worlds." wide>
      <div className={styles.introGrid}>
        <Image src="/images/darren-headshot.webp" width={360} height={540} alt="Darren Dang" priority
          sizes="(max-width: 640px) 240px, (max-width: 1000px) 30vw, 335px" />
        <div className={styles.prose}>
          <p className={styles.lead}>Much of my life has taken me between Vietnam and America, engineering and business, technology and public service. Becoming a husband and father changed how I understood what my parents had given me.</p>
          <p>I currently serve as Chief Technology Officer at the Orange County Employees Retirement System. My career has crossed private technology, consulting, education, courts, and public pensions. Across those settings I keep coming back to the same questions. How do people make decisions? What helps someone else see a problem more clearly?</p>
          <p>I began writing because I wanted some of the thinking behind my choices to remain available to my children after the conversation ended. That became my first book, <Link className="text-link" href="/books/for-those-who-come-after-us/">For Those Who Come After Us</Link>.</p>
        </div>
      </div>
      <section className={styles.section}>
        <h2>What I’m still learning</h2>
        <p>A daughter laughing and telling me I have confirmation bias. A technology pilot failing after weeks of work. A word in Vietnamese carrying something English could not quite hold. Those experiences keep teaching me to ask what I thought I knew and what I should change.</p>
        <div className={styles.links}>
          <Link className="text-link" href="/reading-paths/leadership/">Read about leadership and business</Link>
          <Link className="text-link" href="/reading-paths/personal-discovery/">Read about family and personal discovery</Link>
        </div>
      </section>
      <p className={styles.note}>The views expressed here are my own and do not necessarily represent OCERS or any other institution with which I am affiliated.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileStructuredData) }} />
    </InteriorPage>
  );
}
