import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { IdeaDetailPage } from "@/components/IdeaDetailPage";

export const metadata: Metadata = pageMetadata("/ideas/make-knowledge-travel/", {
  title: "Make Knowledge Travel.",
  description: "Explore the idea that knowledge becomes more valuable when another person can understand it, test it, improve it, and pass it forward.",
  alternates: { canonical: "/ideas/make-knowledge-travel/" },
});

export default function MakeKnowledgeTravelPage() {
  return <IdeaDetailPage path="/ideas/make-knowledge-travel/"
    eyebrow="Learning & Scale"
    title="Make Knowledge Travel."
    opening="In the prologue to Wisdom Has No Rank, I describe a conversation with my daughter about our family’s no-electronics dinner rule. Her memory of how well I followed it differed from mine. The book is more useful because both accounts remain visible."
    paragraphs={[
  "The lesson is not simply that I should listen to my children. Keeping the circumstances and the disagreement allows another reader to understand why I reconsidered my own account. A conclusion without that context is much harder to examine.",
  "At work, the same distinction matters when someone inherits a decision. Knowing what was decided is helpful. Knowing what evidence was available, what alternatives were considered and what remains uncertain lets the next person judge whether the decision still fits.",
  "Not everything that deserves preservation belongs in public. Attribution, consent and confidentiality travel with the knowledge. What we pass on should help someone else think for themselves, not require them to accept our conclusions."
]}
    quote="What we learn becomes more valuable when another person can use it, test it, improve it, and pass it forward."
    example={{"title":"Read the conversation in the Wisdom Has No Rank prologue","href":"/books/wisdom-has-no-rank/prologue-excerpt/"}}
    connections={[
  {
    "title": "A Living Legacy of Wisdom",
    "href": "/ideas/living-legacy/"
  },
  {
    "title": "Letters from Darren",
    "href": "/letters/"
  },
  {
    "title": "Books",
    "href": "/books/"
  },
  {
    "title": "Papers",
    "href": "/papers/"
  },
  {
    "title": "The Dang Genome",
    "href": "/genome/"
  }
]} />;
}
