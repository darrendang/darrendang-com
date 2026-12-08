import { pageMetadata } from "@/lib/seo";
import { WorkStructuredData } from "@/components/WorkStructuredData";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { DevelopmentBookCover } from "@/components/DevelopmentBookCover";
import { RelatedReading } from "@/components/RelatedReading";

export const metadata: Metadata = pageMetadata("/books/the-making-of-the-way/", {
  title: "The Making of The Way",
  description: "The Making of The Way: How Conversation Becomes Discovery tells the story of how Darren Dang's books and The Way emerged through sustained human-AI dialogue, memory, correction, and discovery.",
  alternates: { canonical: "/books/the-making-of-the-way/" },
  openGraph: {
    title: "The Making of The Way | Darren Dang",
    description: "The story of how the books and The Way were made through sustained human-AI dialogue, memory, correction, and discovery.",
    type: "article",
    url: "/books/the-making-of-the-way/",
    images: [
      {
        url: "/images/the-making-of-the-way-display.webp",
        width: 1024,
        height: 1536,
        alt: "Cover of The Making of The Way: How Conversation Becomes Discovery by Darren Dang.",
      },
    ],
  },
});

export default function TheMakingOfTheWayPage() {
  return (
    <InteriorPage path="/books/the-making-of-the-way/" eyebrow="Book 4 · Preparing for Publication" title="The Making of The Way" wide>
      <WorkStructuredData kind="Book" name="The Making of The Way" path="/books/the-making-of-the-way/" description={metadata.description} image="/images/the-making-of-the-way-display.webp" />
      <div className="development-book-grid">
        <div className="development-cover-wrap">
          <DevelopmentBookCover src="/images/the-making-of-the-way-display.webp" alt="Cover of The Making of The Way: How Conversation Becomes Discovery by Darren Dang." />

        </div>

        <div className="development-copy">
          <div className="book-status">Preparing for Publication</div>
          <p className="book-hook">How Conversation Becomes Discovery</p>
          <p className="lead">I had wanted to turn these experiences and lessons into books for years. What changed was not that AI suddenly had my story. It was that dialogue gave me a new way to work with the story I already carried.</p>
          <p>One small example appears in the prologue to Wisdom Has No Rank. A conversation with my daughter made me revise a story I had already written. As the books grew, those kinds of questions and corrections became part of the work.</p>
          <p>This book is for writers, researchers and anyone curious about using AI to think through something difficult. It follows what happened as I worked through memories, questions and competing explanations. AI helped me explore the material; I remained responsible for what was true, what was private and what I chose to publish.</p>
          <div className="development-actions">
            <Link className="button button-dark" href="/ideas/generative-dialogue/">Read about Generative Dialogue</Link>
          </div>
        </div>
      </div>

      <details className="book-preview-section" data-book-optional="">
        <summary>See how the work grew</summary>
        <p>A family book grew through conversations, new writing and the need to keep sources and corrections available.</p>
        <figure className="book-preview-figure">
          <a href="/images/book4-evolution-of-the-way.webp" aria-label="Open Evolution of The Way diagram at full size">
            <Image src="/images/book4-evolution-of-the-way-display.webp" width={1536} height={1024} alt="Evolution of The Way: a family book grows through dialogue, multiple expressions, memory and governance into a continuing learning system. Later layers build on earlier work." sizes="(max-width: 760px) 100vw, 680px" />
          </a>
          <figcaption>Evolution of The Way. The layers accumulated; later language did not exist at the beginning. <a href="/images/book4-evolution-of-the-way.webp">Open the full-size diagram.</a></figcaption>
        </figure>
      </details>

      <aside className="development-status-note">
        <strong>Current state</strong>
        <p><em>The Making of The Way</em> is being prepared for publication. Print and ebook preparation is underway. A publication date has not been announced.</p>
      </aside>
      <RelatedReading sourcePath="/books/the-making-of-the-way/" works={[
        { title: "The Correction I Almost Left Out", href: "/books/wisdom-has-no-rank/prologue-excerpt/" },
        { title: "Make Knowledge Travel", href: "/ideas/make-knowledge-travel/" },
        { title: "The Dang Genome", href: "/genome/" },
      ]} />
    </InteriorPage>
  );
}
