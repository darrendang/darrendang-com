import { pageMetadata } from "@/lib/seo";
import { WorkStructuredData } from "@/components/WorkStructuredData";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { DevelopmentBookCover } from "@/components/DevelopmentBookCover";
import { RelatedReading } from "@/components/RelatedReading";
import { MusicCompanion } from "@/components/MusicCompanion";
import { shapeBeneathLyrics } from "@/lib/songLyrics";

export const metadata = pageMetadata("/books/dots/", {
  title: "D.O.T.S. — Book 3",
  description: "Explore Darren Dang's Book 3, D.O.T.S. — Collect Dots. Connect Dots. Create Something New. A reader-first book about seeing connections across experience and disciplines and turning them into useful possibilities.",
});

const samples = [
  {
    number: "01",
    stage: "Beginning",
    type: "Selected Prologue · Discovery",
    title: "The Idea That Did Not Belong",
    copy: "A preschool planning problem becomes clearer when a marketing idea reveals the same decision structure beneath a completely different surface.",
    href: "/books/dots/the-idea-that-did-not-belong/",
    cta: "Read the selected passage →",
  },
  {
    number: "02",
    stage: "Middle",
    type: "Selected Chapter · Search",
    title: "Who Has No Choice But to Be Good at This?",
    copy: "Instead of benchmarking only peers, D.O.T.S. asks where the same underlying problem has forced people to develop hard-earned discipline under consequence.",
    href: "/books/dots/who-has-no-choice-but-to-be-good-at-this/",
    cta: "Read the selected passage →",
  },
  {
    number: "03",
    stage: "Later",
    type: "Selected Chapter · Reality",
    title: "What Did Reality Actually Say?",
    copy: "A connection is only a candidate until evidence is allowed to challenge it. CREATE turns clever possibility into something reality can accept, change, or reject.",
    href: "/books/dots/what-did-reality-actually-say/",
    cta: "Read the selected passage →",
  },
];

export default function DotsBook() {
  return (
    <InteriorPage path="/books/dots/" eyebrow="Book 3 · Forthcoming" title="D.O.T.S." wide>
      <WorkStructuredData kind="Book" name="D.O.T.S." path="/books/dots/" description={metadata.description} image="/images/dots-cover.webp" />
      <div className="development-book-grid">
        <div className="development-cover-wrap">
          <DevelopmentBookCover src="/images/dots-cover.webp" alt="Current cover for D.O.T.S. by Darren Dang." />
          
        </div>
        <div className="development-copy">
          <div className="book-status">Forthcoming · Read selected passages</div>
          <p className="dots-line">Collect Dots. Connect Dots. Create Something New.</p>
          <p className="lead">A marketing idea once helped me see a preschool planning problem differently. What mattered was not where the idea came from, but whether the same kind of problem lay underneath.</p>
          <p>This book follows that habit of looking beyond familiar fields, finding connections that genuinely fit, and testing what we make from them. It is for anyone facing a problem their usual approaches have not solved.</p>
          <p>A good analogy is only the beginning. The connection still has to survive contact with reality.</p>
          <div className="development-actions">
            <Link className="button button-dark" href="#inside-book-3">Read a sample</Link>
            <Link className="text-link" href="/dots/">Explore the D.O.T.S. method</Link>
          </div>
        </div>
      </div>

      <section className="book-samples" id="inside-book-3" aria-labelledby="inside-book-3-title">
        <div className="book-samples-intro">
          <div className="eyebrow bronze">Inside Book 3</div>
          <h2 id="inside-book-3-title">Read from the book</h2>
          <p className="lead">Three selected passages on finding a connection, looking beyond your field and testing an idea.</p>
        </div>
        <div className="sample-path">
          {samples.map((sample) => (
            <article className="sample-card" key={sample.number}>
              <div className="sample-marker" aria-hidden="true"><span>{sample.number}</span></div>
              <div className="sample-stage">{sample.stage}</div>
              <div className="sample-type">{sample.type}</div>
              <h3>{sample.title}</h3>
              <p>{sample.copy}</p>
              <Link className="text-link" href={sample.href}>{sample.cta}</Link>
            </article>
          ))}
        </div>
        <p className="sample-note">These are selected passages, not complete chapters.</p>
      </section>

      <blockquote className="trilogy-map-quote">D.O.T.S. finds possibility. CREATE earns a possibility.</blockquote>

      <MusicCompanion
        eyebrow="Listen · Hear the pattern"
        title="The Shape Beneath"
        description="A musical interpretation of the Book 3 lens: look beneath the label, notice structural resemblance across different contexts, transfer carefully, and let reality answer back."
        tracks={[
          {
            title: "The Shape Beneath",
            src: "/audio/Song-The-Shape-Beneath.mp3",
            description: "The song follows the movement from collected fragments to structure, transfer, synthesis, experimentation, and the next dot. It is an artistic interpretation; the adjacent Book 3 text remains the authority for the D.O.T.S. and CREATE methods.",
            lyrics: shapeBeneathLyrics,
          },
        ]}
        note="The song intentionally compresses and interprets the method. For the canonical D.O.T.S. and CREATE definitions, use the book and method pages."
      />

      <RelatedReading sourcePath="/books/dots/" works={[
        { title: "The D.O.T.S. method", href: "/dots/" },
        { title: "Wisdom Has No Rank", href: "/books/wisdom-has-no-rank/" },
        { title: "The Making of The Way", href: "/books/the-making-of-the-way/" },
      ]} />

      <aside className="development-status-note">
        <strong>Publication status</strong>
        <p>Forthcoming. A publication date has not been announced.</p>
      </aside>
    </InteriorPage>
  );
}
