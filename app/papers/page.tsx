import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";

export const metadata = pageMetadata("/papers/", {
  title: "Papers & Talks",
  description: "Explore The Way Papers and Darren Dang's applied papers and talks on technology, AI, governance, institutional capability, judgment, trust, and public service.",
});

export default function Papers() {
  return <InteriorPage path="/papers/" eyebrow="Papers & Talks" title="Different kinds of longer-form thinking." wide>
    <p className="lead">Some writing develops the living ideas of The Way. Other work applies ideas to professional and institutional questions. They can inform one another without becoming the same publication stream.</p>

    <section className="genome-boundary">
      <div className="eyebrow bronze">The Way Papers</div>
      <h2>Living ideas and evolving thought.</h2>
      <p className="lead">The Way Papers give consequential ideas room for disciplined examination: observation, tension, proposition, mechanism, testing, challenge, and open questions.</p>
      <p>Each Paper is released only after its own publication review. No unpublished draft is promoted merely as a teaser.</p>
      <div className="paper-index-card">
        <div className="book-status">The Way Papers · Foundation · December 2026</div>
        <h3 className="type-editorial">Leadership as an Anchor Amid Change</h3>
        <p className="paper-subtitle">Providing Stability in the Age of AI</p>
        <p>Be the anchor amid change, not the obstacle to change. Four leadership responsibilities help people navigate uncertainty with purpose, direction, trust and capability.</p>
        <div className="actions"><Link className="button button-dark" href="/papers/leadership-as-an-anchor-amid-change/">Read the paper</Link></div>
      </div>
      <div className="paper-index-card">
        <div className="book-status">The Way Papers · Foundation · December 2026</div>
        <h3 className="type-editorial">Critical Thinking Is King</h3>
        <p className="paper-subtitle">Preserving Human Judgment in the Age of Artificial Intelligence</p>
        <p>AI should not be a substitute for critical thinking. A short essay on using AI to challenge assumptions and strengthen independent human judgment.</p>
        <div className="actions"><Link className="button button-dark" href="/papers/critical-thinking-is-king/">Read the paper</Link></div>
      </div>
      <div className="paper-index-card">
        <div className="book-status">The Way Papers · Framework · December 2026</div>
        <h3 className="type-editorial">Building Human Capacity in the Age of AI</h3>
        <p className="paper-subtitle">Developing People, Strengthening Institutions, and Creating Lasting Value Through Technology</p>
        <p>How can AI and automation release capacity that leaders intentionally reinvest in people, public service, and institutional strength? A proposed Capacity Dividend and three dimensions of return help frame lasting value.</p>
        <div className="actions"><Link className="button button-dark" href="/papers/building-human-capacity/">Read the paper</Link></div>
      </div>
      <div className="paper-index-card">
        <div className="book-status">The Way Papers · Framework · November 2026</div>
        <h3 className="type-editorial">Staying in Sync</h3>
        <p className="paper-subtitle">How Organizations Can Move Faster With AI</p>
        <p>What happens when AI speeds up one step and the people or systems receiving the work need more time? A public pension example shows how leaders can keep the work moving and retain the ability to correct errors.</p>
        <div className="actions"><Link className="button button-dark" href="/papers/staying-in-sync/">Read the paper</Link></div>
      </div>
      <div className="paper-index-card">
        <div className="book-status">The Way Papers · Framework · October 2026</div>
        <h3 className="type-editorial">Building Agency Before Agents</h3>
        <p className="paper-subtitle">Why Human Judgment, Institutional Intelligence, and Responsible Governance Must Come Before Autonomous AI</p>
        <p>AI agents can act. Are organizations ready to govern what they do? A proposed Agency Gap diagnostic and five readiness gates help frame responsible delegation.</p>
        <div className="actions"><Link className="button button-dark" href="/papers/building-agency-before-agents/">Read the paper</Link></div>
      </div>
      <div className="boundary-stack">
        <article><span>Foundation</span><strong>A consequential proposition worth establishing clearly.</strong></article>
        <article><span>Framework</span><strong>A useful structure for seeing or working with a problem.</strong></article>
        <article><span>Inquiry</span><strong>A consequential question whose boundary deserves examination.</strong></article>
        <article><span>Synthesis</span><strong>Connections that reveal a new proposition or way of seeing.</strong></article>
      </div>
    </section>

    <section className="genome-layers">
      <div className="eyebrow bronze">Applied papers & talks</div>
      <h2>Ideas meeting professional and institutional questions.</h2>
      <p>These are independent educational and strategic works, not consulting materials or official positions of Darren&apos;s employer. Applied work remains distinct from The Way Papers even when the underlying ideas connect.</p>
      <div className="paper-index-card">
        <div className="book-status">Version 1.1 · September 2026 · Public-sector AI</div>
        <h2>From AI Experiments to Institutional Capability</h2>
        <p className="paper-subtitle">A Stewardship Agenda for Public Pension Boards and Executive Leaders</p>
        <p>How can a public pension system turn AI possibility into durable public value without outrunning trust?</p>
        <p>The paper examines mission, value, trust, risk, readiness, portfolio stewardship, governance at decision moments, institutional capability, and the need to reassess as evidence changes.</p>
        <div className="actions">
          <Link className="button button-dark" href="/papers/from-ai-experiments-to-institutional-capability/">Read version 1.1</Link>
        </div>
      </div>
    </section>

    <section className="genome-boundary">
      <div className="eyebrow bronze">A related expression</div>
      <h2>What happens after the idea leaves the page?</h2>
      <p>The Way in Motion is the case-study stream: evidence, consequences, limits, and revision when an idea meets reality.</p>
      <Link className="text-link" href="/the-way-in-motion/">Explore The Way in Motion →</Link>
    </section>
  </InteriorPage>;
}
