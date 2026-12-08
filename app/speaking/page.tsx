import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { PracticeMap, PracticeTakeaway } from "@/components/PracticeGuide";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/EditorialPages.module.css";

const path = "/speaking/";

export const metadata = pageMetadata(path, {
  title: "Speaking on Leadership, AI and Public Service",
  description: "Explore Darren Dang’s public talks and interviews on leadership, public service, data and AI, with related writing and a professional contact.",
});

export default function Speaking() {
  return (
    <InteriorPage path={path} eyebrow="Speaking" title="Speaking on leadership, AI and public service" wide>
      <p className={styles.lead}>I enjoy conversations with people who are trying to make their organizations better. Many of my talks grow out of questions I have faced in public service: how we help people use data, how we lead through change, and how we make good decisions about AI.</p>
      <a className="text-link" href="mailto:dangphibang@gmail.com?subject=Speaking%20or%20professional%20inquiry">Contact me about a speaking engagement</a>

      <section className={styles.section}>
        <h2>Selected talks and interviews</h2>
        <h3>AI and the Future Evolution of Public Pensions Over the Next Few Years</h3>
        <p>December 3, 2026 · CALAPRS Advanced Course in Retirement Plan Administration, San Jose. The published program lists this session on how AI, data, automation and cybersecurity may change public pension operations.</p>
        <p><a className="text-link" href="https://members.calaprs.org/eventcalendar/Details/advanced-course-in-retirement-plan-administration-2026-1593578?sourceTypeId=Website">Course information</a></p>
        <h3>Upskilling Staff through AI Tools</h3>
        <p>September 24, 2026 · NCPERS Public Pension HR Summit, Phoenix. I spoke about helping employees use AI in their everyday work while retaining judgment and responsibility for the result.</p>
        <p><a className="text-link" href="https://www.ncpers.org/2026-public-pension-hr-summit">Summit recap and program</a> · <Link className="text-link" href="/papers/building-human-capacity/">Read about building human capacity</Link></p>
        <h3>AI for Pension Trustees</h3>
        <p>September 2, 2026 · CalSTRS Board education. Steve Delaney and I discussed practical AI use, better questions and responsible oversight.</p>
        <p><a className="text-link" href="https://www.calstrs.com/files/ff4a69492/TRB%2B2026-09%2BItem%2B11.00.pdf#page=2">CalSTRS public board report</a></p>
        <h3>From Experimentation to Enterprise: Building an AI Strategy for Public Pension Systems</h3>
        <p>July 30, 2026 · NCPERS webinar with OCERS CEO Steve Delaney. We discussed how pension systems can choose AI use cases, govern their adoption, prepare staff and protect public trust.</p>
        <p><a className="text-link" href="https://www.ncpers.org/events/from-experimentation-to-enterprise-building-an-ai-strategy-for-public-pension-systems">Event information</a></p>
        <h3>How Orange County Courts’ Data Modernization Became a Benchmark of Judicial Innovation</h3>
        <p>October 23, 2024 · On the <em>Data Driven Leadership</em> podcast, I discussed data sharing across courts and using data to make resource decisions. The statewide data discussion begins at about 13:30; the internal resource example at about 16:15.</p>
        <a className="text-link" href="https://resultant.com/podcasts/how-orange-county-courts-data-modernization-became-a-benchmark-of-judicial-innovation/">Listen to the October 2024 episode or read the transcript</a>
      </section>

      <section className={styles.section}>
        <h2>Published elsewhere</h2>
        <p>In <em>Building Agency Before Agents</em>, I wrote about the accountability, trusted knowledge and human judgment institutions need before expanding the use of AI agents.</p>
        <a className="text-link" href="https://www.govciooutlookeurope.com/leadership-perspective/darren-dang-nid-2826.html">Building Agency before Agents · Gov CIO Outlook</a>
        <p><Link className="text-link" href="/papers/building-agency-before-agents/">Read my longer paper on DarrenDang.com</Link></p>
      </section>
      <PracticeMap path={path} question="Topics I enjoy exploring with an audience" examples={[
        {
          href: "/books/wisdom-has-no-rank/",
          label: "Developing people and leaders",
          connection: "A former mentor finds himself learning from someone he once guided. Where does a team hear an insight that its leader has missed?",
        },
        {
          href: "/papers/building-agency-before-agents/",
          label: "AI, technology and operations",
          connection: "Imagine an AI assistant checking service credits and drafting a reply to a retirement applicant. Who can question the answer and correct the record?",
        },
        {
          href: "/papers/from-ai-experiments-to-institutional-capability/",
          label: "Governance and executive judgment",
          connection: "Once a pilot works, a board faces another decision. What evidence would justify expanding the service, and what would persuade the board to stop?",
        },
      ]} />

      <details className={styles.more}>
        <summary>More topics</summary>
        <p>For a group stuck on a familiar problem, the <Link href="/dots/">D.O.T.S. method</Link> shows how to look for someone in another field who has already had to solve it.</p>
        <p>For colleagues redesigning a workflow, <Link href="/ideas/automate-the-repetition-preserve-human-judgment/">Automate the Repetition. Preserve Human Judgment.</Link> asks which steps a tool can handle and who should decide an exception.</p>
      </details>
      <p className={styles.note}>Unless expressly identified as an official institutional presentation, the views shared here are Darren’s own and do not necessarily represent OCERS or any other affiliated organization.</p>
      <PracticeTakeaway theme="leadership-and-people">The best part of these conversations is what we learn from one another.</PracticeTakeaway>
    </InteriorPage>
  );
}
