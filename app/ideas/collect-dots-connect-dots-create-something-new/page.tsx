import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { IdeaDetailPage } from "@/components/IdeaDetailPage";

export const metadata: Metadata = pageMetadata("/ideas/collect-dots-connect-dots-create-something-new/", {
  title: "D.O.T.S. is a way of seeing problems",
  description: "Explore the D.O.T.S. idea, its relationship to the full D.O.T.S. method, Book 3, cases, and The Way.",
  alternates: { canonical: "/ideas/collect-dots-connect-dots-create-something-new/" },
});

export default function DotsIdeaPage() {
  return <IdeaDetailPage path="/ideas/collect-dots-connect-dots-create-something-new/"
    eyebrow="Learning & Innovation"
    title="D.O.T.S. is a way of seeing problems."
    opening="When I was helping shape the Los Angeles Universal Preschool master plan, people in the room had strong and sometimes competing ideas about what the system should look like. At the same time, I was studying conjoint analysis in a marketing class at Anderson."
    paragraphs={[
  "Marketing uses conjoint analysis to understand how people choose among combinations of product features. In preschool planning, the choices were different: teacher qualifications, the length of the school day, the ages served, and how quickly the program could grow. The underlying problem was familiar. Both involved understanding preferences and tradeoffs.",
  "The analysis helped us see patterns in those preferences. It did not decide what anyone should value. That experience taught me to look beyond a problem’s label and ask where else people have faced a similar decision.",
  "A connection is a possibility, not proof. What worked in one field may need to be adapted or may not work at all in another. The useful part is what survives testing in the new context. D.O.T.S. opens that possibility; CREATE is the work of giving it form and testing it."
]}
    quote="D.O.T.S. finds possibility. CREATE earns a possibility."
    example={{"title":"Read the preschool planning story in Connect the Dots","href":"/books/for-those-who-come-after-us/connect-the-dots/"}}
    connections={[
  {
    "title": "The D.O.T.S. method and its limits",
    "href": "/dots/"
  },
  {
    "title": "D.O.T.S. (the book)",
    "href": "/books/dots/"
  },
  {
    "title": "From AI Experiments to Institutional Capability",
    "href": "/papers/from-ai-experiments-to-institutional-capability/"
  },
  {
    "title": "Generative Dialogue",
    "href": "/ideas/generative-dialogue/"
  }
]} />;
}
