import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { IdeaDetailPage } from "@/components/IdeaDetailPage";

export const metadata: Metadata = pageMetadata("/ideas/generative-dialogue/", {
  title: "Generative Dialogue",
  description: "Generative Dialogue is disciplined conversation through which ideas are clarified, challenged, refined, and transformed into discovery.",
  alternates: { canonical: "/ideas/generative-dialogue/" },
  openGraph: {
    title: "Generative Dialogue | Darren Dang",
    description: "Disciplined conversation through which ideas are clarified, challenged, refined, and transformed into discovery.",
    type: "article",
    url: "/ideas/generative-dialogue/",
  },
});

export default function GenerativeDialoguePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        "@id": "https://darrendang.com/ideas/generative-dialogue/#idea",
        name: "Generative Dialogue",
        description: "Disciplined conversation through which ideas are clarified, challenged, refined, and transformed into discovery.",
        url: "https://darrendang.com/ideas/generative-dialogue/",
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: "Ideas by Darren Dang",
          url: "https://darrendang.com/ideas/",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://darrendang.com/" },
          { "@type": "ListItem", position: 2, name: "Ideas", item: "https://darrendang.com/ideas/" },
          { "@type": "ListItem", position: 3, name: "Generative Dialogue", item: "https://darrendang.com/ideas/generative-dialogue/" },
        ],
      },
    ],
  };

  return (
    <>
      <IdeaDetailPage path="/ideas/generative-dialogue/"
    eyebrow="Conversation, Discovery & Human Judgment"
    title="Generative Dialogue"
    opening="When I began writing my books, I had stories and questions that I thought I understood. Through sustained conversation, some of those ideas changed. A question would reveal an assumption, a remembered experience would complicate an explanation, or two seemingly separate ideas would turn out to belong together."
    paragraphs={[
  "The Making of The Way documents that process. It is not a story of finding the perfect prompt. It is a record of thinking that changed through questioning, reflection, challenge and revision. Sometimes the most useful outcome of a conversation was a better question rather than an answer.",
  "The process is familiar outside AI too. In a conversation between a parent and child, a mentor and learner, or two colleagues, each person can bring a different account of what happened. Neither needs to begin with the complete answer. Their differences may make something new visible.",
  "AI can help retrieve information, compare accounts, propose connections and challenge an assumption. Its contributions still need to be tested against evidence. The human remains responsible for purpose, judgment, corrections, privacy, approval and what is ultimately shared. Agreement alone is not evidence that the thinking improved."
]}
    quote="The purpose is not to get an answer faster. It is to think more deeply than either participant might have thought alone."
    example={{"title":"Explore The Making of The Way","href":"/books/the-making-of-the-way/"}}
    connections={[
  {
    "title": "D.O.T.S.",
    "href": "/dots/"
  },
  {
    "title": "Make Knowledge Travel",
    "href": "/ideas/make-knowledge-travel/"
  },
  {
    "title": "Building Agency Before Agents",
    "href": "/papers/building-agency-before-agents/"
  },
  {
    "title": "Browse all ideas",
    "href": "/ideas/"
  }
]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
