import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { PracticeMap, PracticeTakeaway } from "@/components/PracticeGuide";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";

const path = "/speaking/";

export const metadata = pageMetadata(path, {
  title: "Speaking on Leadership, AI and Public Service",
  description: "Choose a speaking topic for team leaders, technology teams or public boards. Read Darren Dang’s work, hear his court data conversation, or contact him about an event.",
});

export default function Speaking() {
  return (
    <InteriorPage path={path} eyebrow="Speaking" title="Speaking on leadership, AI and public service" wide>
      <p className={styles.lead}>Darren speaks about leading people through change, using technology in public institutions and the decisions leaders face when new tools arrive.</p>
      <a className="text-link" href="mailto:dangphibang@gmail.com?subject=Speaking%20or%20professional%20inquiry">Email Darren about speaking</a>

      <PracticeMap path={path} question="What decision is your audience facing?" examples={[
        {
          href: "/books/wisdom-has-no-rank/",
          label: "For team leaders",
          connection: "A former mentor finds himself learning from someone he once guided. Where does a team hear an insight that its leader has missed?",
        },
        {
          href: "/papers/building-agency-before-agents/",
          label: "For technology and operations teams",
          connection: "Imagine an AI assistant checking service credits and drafting a reply to a retirement applicant. Who can question the answer and correct the record?",
        },
        {
          href: "/papers/from-ai-experiments-to-institutional-capability/",
          label: "For boards and executives",
          connection: "Once a pilot works, a board faces another decision. What evidence would justify expanding the service, and what would persuade the board to stop?",
        },
      ]} />

      <section className={styles.section}>
        <h2>Selected public appearances</h2>
        <h3>From Experimentation to Enterprise: Building an AI Strategy for Public Pension Systems</h3>
        <p>July 30, 2026 · NCPERS webinar with OCERS CEO Steve Delaney. The discussion covers use-case selection, governance, cybersecurity, staff readiness and public trust.</p>
        <p><a className="text-link" href="https://www.ncpers.org/events/from-experimentation-to-enterprise-building-an-ai-strategy-for-public-pension-systems">Event information</a></p>
        <h3>How Orange County Courts’ Data Modernization Became a Benchmark of Judicial Innovation</h3>
        <p>October 2024 · On the <em>Data Driven Leadership</em> podcast, Darren discussed how Orange County Superior Court used data to make the case for resources. That part of the conversation begins at 13:20.</p>
        <a className="text-link" href="https://resultant.com/podcasts/how-orange-county-courts-data-modernization-became-a-benchmark-of-judicial-innovation/">Listen to the October 2024 episode or read the transcript</a>
      </section>

      <section className={styles.section}>
        <h2>Published elsewhere</h2>
        <p>Gov CIO Outlook published Darren’s article on why institutions need sound judgment and clear accountability before expanding the use of AI agents.</p>
        <a className="text-link" href="https://www.govciooutlookeurope.com/leadership-perspective/darren-dang-nid-2826.html">Building Agency before Agents · Gov CIO Outlook</a>
      </section>
      <details className={styles.more}>
        <summary>Two more topics for a workshop</summary>
        <p>For a group stuck on a familiar problem, the <Link href="/dots/">D.O.T.S. method</Link> shows how to look for someone in another field who has already had to solve it.</p>
        <p>For colleagues redesigning a workflow, <Link href="/ideas/automate-the-repetition-preserve-human-judgment/">Automate the Repetition. Preserve Human Judgment.</Link> asks which steps a tool can handle and who should decide an exception.</p>
      </details>
      <p className={styles.note}>Unless expressly identified as an official institutional presentation, the views shared here are Darren’s own and do not necessarily represent OCERS or any other affiliated organization.</p>
      <PracticeTakeaway theme="leadership-and-people">The person who spots a problem needs a way to reach the person who can change the decision.</PracticeTakeaway>
    </InteriorPage>
  );
}
