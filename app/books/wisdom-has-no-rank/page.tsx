import { pageMetadata } from "@/lib/seo";
import { WorkStructuredData } from "@/components/WorkStructuredData";
import { DevelopmentBookCover } from "@/components/DevelopmentBookCover";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { BookPurchase } from "@/components/BookPurchase";
import { RelatedReading } from "@/components/RelatedReading";
import { MusicCompanion } from "@/components/MusicCompanion";
import { noRankLyrics } from "@/lib/songLyrics";

export const metadata = pageMetadata("/books/wisdom-has-no-rank/", {
  title: "Wisdom Has No Rank",
  description: "Wisdom Has No Rank by Darren Dang explores who we can learn from and how we stay teachable. Available in English hardcover and paperback. See the purchase guide for current Kindle ordering information.",
});

const parts = [
  ["I", "SEE YOURSELF MORE CLEARLY", "What can the people closest to me see that I cannot?"],
  ["II", "COMPLETE YOUR STRENGTHS", "What can another person's strengths protect or reveal that mine cannot?"],
  ["III", "MAKE BETTER DECISIONS", "What changes when I let another perspective test my judgment?"],
  ["IV", "MULTIPLY PEOPLE", "How do I give people room to grow—and let their growth change me?"],
  ["V", "DESIGN A TEACHABLE LIFE", "How do I make teachability intentional instead of accidental?"],
  ["VI", "WISDOM FLOWS BOTH WAYS", "What happens when what we teach comes back changed?"],
];

const samples = [
  {
    number: "01",
    stage: "Beginning",
    type: "Selected Prologue · Correction",
    title: "The Correction I Almost Left Out",
    copy: "A daughter corrects the story her father tells about himself—and the correction becomes the opening argument for teachability.",
    href: "/books/wisdom-has-no-rank/prologue-excerpt/",
    cta: "Read the selected passage →",
  },
  {
    number: "02",
    stage: "Middle",
    type: "Selected Chapter · Reversal",
    title: "The Person I Developed Developed Me",
    copy: "A relationship that began with Darren as the more senior teacher changes direction when Chris Lombardo becomes someone Darren needs to learn from.",
    href: "/books/wisdom-has-no-rank/person-i-developed/",
    cta: "Read the selected passage →",
  },
  {
    number: "03",
    stage: "Later",
    type: "Selected Interlude · Language & culture",
    title: "The Word English Could Not Hold",
    copy: "A word Darren knew less fluently—Nghĩa—gave him a fuller way to name duty, love, memory, and what one generation carries forward.",
    href: "/books/wisdom-has-no-rank/the-word-english-could-not-hold/",
    cta: "Read the selected passage →",
  },
];

export default function WisdomHasNoRank() {
  return (
    <InteriorPage path="/books/wisdom-has-no-rank/" eyebrow="Book 2 · Published" title="Wisdom Has No Rank" wide>
      <WorkStructuredData kind="Book" name="Wisdom Has No Rank" path="/books/wisdom-has-no-rank/" description={metadata.description} image="/images/wisdom-has-no-rank-cover.webp" />
      <div className="development-book-grid">
        <div className="development-cover-wrap">
          <DevelopmentBookCover src="/images/wisdom-has-no-rank-cover.webp" alt="Current cover for Wisdom Has No Rank by Darren Dang." />
        </div>
        <div className="development-copy">
          <div className="book-status">Hardcover and paperback available · Kindle ordering information below</div>
          <p className="book-hook">Who or what might I still learn from?</p>
          <p className="lead">When my daughter corrected a story I was telling about our family dinners, I had a choice. I could keep the version that made me look better, or I could listen.</p>
          <p>This book is about those moments. Children teach parents. People we once mentored help us see our own limitations. Another culture or language gives us a way to understand something we had missed.</p>
          <p>Experience and responsibility still matter. So does the willingness to learn from people we might otherwise overlook.</p>
          <div className="development-actions">
            <Link className="button button-dark" href="#buy">Choose your edition</Link>
            <Link className="text-link" href="#inside-book-2">Read a sample</Link>
          </div>
        </div>
      </div>

      <BookPurchase bookId="book2" />

      <section className="book-samples" id="inside-book-2" aria-labelledby="inside-book-2-title">
        <div className="book-samples-intro">
          <div className="eyebrow bronze">Inside Book 2</div>
          <h2 id="inside-book-2-title">Read from the book</h2>
          <p className="lead">Three selected passages about family, mentoring and language.</p>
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

      <details className="development-themes" data-book-optional="">
        <summary>Explore the six parts of the book</summary>
        <div className="book2-part-grid">
          {parts.map(([number, title, question]) => (
            <article key={number}>
              <span>PART {number}</span>
              <h3>{title}</h3>
              <p>{question}</p>
            </article>
          ))}
        </div>
      </details>

      <MusicCompanion
        eyebrow="Listen · The idea in music"
        title="No Rank (Both Ways)"
        description="A musical interpretation of Book 2’s central tension: authority, expertise, and responsibility still matter, but hierarchy should not decide in advance what truth is allowed to teach us."
        tracks={[
          {
            title: "No Rank (Both Ways)",
            src: "/audio/Song-No-Rank.mp3",
            description: "The song moves through family correction, leadership, complementary strengths, expertise, and the moment a lesson returns improved by the next generation.",
            lyrics: noRankLyrics,
          },
        ]}
        note="The song interprets the book’s ideas; the book remains the fuller source for the stories, distinctions, and argument."
      />

      <RelatedReading sourcePath="/books/wisdom-has-no-rank/" works={[
        { title: "Wisdom Has No Rank (the idea)", href: "/ideas/wisdom-has-no-rank/" },
        { title: "For Those Who Come After Us", href: "/books/for-those-who-come-after-us/" },
        { title: "D.O.T.S.", href: "/books/dots/" },
        { title: "When a map becomes a script", href: "/books/wisdom-has-no-rank/test-child-map/" },
      ]} />

    </InteriorPage>
  );
}
