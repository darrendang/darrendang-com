import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { IdeaDetailPage } from "@/components/IdeaDetailPage";

export const metadata: Metadata = pageMetadata("/ideas/automate-the-repetition-preserve-human-judgment/", {
  title: "Automate the Repetition. Preserve Human Judgment.",
  description: "Explore Darren Dang's principle for using technology and AI to remove mechanical work while preserving accountable human judgment.",
  alternates: { canonical: "/ideas/automate-the-repetition-preserve-human-judgment/" },
});

export default function HumanJudgmentIdeaPage() {
  return <IdeaDetailPage path="/ideas/automate-the-repetition-preserve-human-judgment/"
    eyebrow="Technology & AI"
    title="Automate the Repetition. Preserve Human Judgment."
    opening="Imagine a pension office where an AI assistant prepares replies to member inquiries. It can retrieve information, summarize a record and draft a response in seconds. Then a member’s record changes, and the draft relies on information that is no longer current."
    paragraphs={[
  "The person reviewing that reply needs to recognize the exception, find the current evidence and decide what can responsibly be communicated. Faster drafting is valuable only if the member receives a correct answer.",
  "I see a tremendous opportunity to use technology for repeated tasks such as searching, comparing, routing and reconciling. The time we recover can go toward the work that calls for context, judgment and relationships.",
  "That does not mean every action requires a human review. The appropriate boundary can change as evidence and systems improve. What matters is that responsibility remains clear, uncertainty is handled and consequential decisions are not quietly delegated beyond the authority we intended."
]}
    quote="Automate what repeats. Preserve the judgment that carries responsibility."
    example={{"title":"Read the hypothetical pension-office example in Staying in Sync","href":"/papers/staying-in-sync/"}}
    connections={[
  {
    "title": "Building Agency Before Agents",
    "href": "/papers/building-agency-before-agents/"
  },
  {
    "title": "Generative Dialogue",
    "href": "/ideas/generative-dialogue/"
  },
  {
    "title": "The Way in Motion",
    "href": "/the-way-in-motion/"
  },
  {
    "title": "Speaking",
    "href": "/speaking/"
  }
]} />;
}
