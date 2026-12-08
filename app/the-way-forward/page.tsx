import { pageMetadata } from "@/lib/seo";
import { WorkStructuredData } from "@/components/WorkStructuredData";
import Link from "next/link";
import Image from "next/image";
import { InteriorPage } from "@/components/InteriorPage";
import { DevelopmentBookCover } from "@/components/DevelopmentBookCover";
import { RelatedReading } from "@/components/RelatedReading";

export const metadata = pageMetadata("/the-way-forward/", {
  title: "The Way Forward",
  description: "The Way Forward is Darren Dang's fifth book: a reader-facing synthesis that asks what you will do with what you inherit, learn, discover, create, and choose to pass forward.",
});

export default function TheWayForwardPage() {
  return (
    <InteriorPage path="/the-way-forward/" eyebrow="Book 5 · In Development" title="The Way Forward" wide>
      <WorkStructuredData kind="Book" name="The Way Forward" path="/the-way-forward/" description={metadata.description} image="/images/the-way-forward.webp" />
      <div className="development-book-grid">
        <div className="development-cover-wrap">
          <DevelopmentBookCover src="/images/the-way-forward-display.webp" alt="The Way Forward: Learning, Discovering, Creating, and Passing It On by Darren Dang." />
        </div>
        <div className="development-copy">
          <p className="book-hook">Learning, Discovering, Creating, and Passing It On</p>
          <p className="lead">A compass can help us understand where we are and what directions are available. It cannot choose our destination or walk the road for us.</p>
          <p>This book is for anyone at a crossroads, or wondering what to do with the lessons of a lifetime. It brings together reflection and everyday choices, with room for the reader to decide what a meaningful next step looks like.</p>
          <p>Fifteen chapters, five Compass Checks and four diagrams offer different places to begin.</p>
          <Link className="button button-dark" href="/the-way-forward/prologue/">Read a prologue excerpt</Link>
        </div>
      </div>

      <details className="book-preview-section" data-book-optional="">
        <summary>Explore the learning cycle</summary>
        <p>Learn. Know. Discover. Create. Transmit. Learn again. The cycle connects reflection, action and what we learn from the outcome. It is not a required sequence.</p>
        <figure className="book-preview-figure">
          <a href="/images/book5-way-forward-cycle.svg" aria-label="Open The Way Forward Cycle diagram at full size">
            <Image src="/images/book5-way-forward-cycle.svg" width={1000} height={1020} alt="Learn, know, discover, create, transmit, and learn again form a returning cycle around The Way, Your Way, and The Way Forward. The reader chooses the direction." sizes="(max-width: 760px) 100vw, 680px" />
          </a>
          <figcaption>The Way Forward Cycle. Orientation returns to learning; the reader chooses where to go. <a href="/images/book5-way-forward-cycle.svg">Open the full-size diagram.</a></figcaption>
        </figure>
      </details>

      <aside className="development-status-note">
        <strong>Current state</strong>
        <p><em>The Way Forward</em> is forthcoming. The selected prologue introduces the work in progress. A publication date has not been announced.</p>
      </aside>

      <RelatedReading sourcePath="/the-way-forward/" works={[
        { title: "Explore the books", href: "/books/" },
        { title: "The Way", href: "/the-way/" },
      ]} />
    </InteriorPage>
  );
}
