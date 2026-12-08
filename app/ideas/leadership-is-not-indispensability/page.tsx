import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { IdeaDetailPage } from "@/components/IdeaDetailPage";

export const metadata: Metadata = pageMetadata("/ideas/leadership-is-not-indispensability/", {
  title: "Leadership Is Not Indispensability.",
  description: "Explore the idea that strong leadership builds people, judgment, and systems that continue working when the leader is not in the room.",
  alternates: { canonical: "/ideas/leadership-is-not-indispensability/" },
});

export default function LeadershipIdeaPage() {
  return <IdeaDetailPage path="/ideas/leadership-is-not-indispensability/"
    eyebrow="Leadership & Capability"
    title="Leadership Is Not Indispensability."
    opening="Years after I had helped develop a colleague at the Orange County Department of Education, I watched him supervise an employee at the Court with whom I had a difficult history. He listened to her expertise, gave her ownership and entrusted her with more responsibility. She contributed more than I had expected."
    paragraphs={[
  "He had the advantage of not carrying my history with her. I cannot know how much that mattered. But watching him also helped me recognize that he was better with people than I was in some situations. Someone I had once mentored was now teaching me.",
  "There is a difference between being needed and developing people who can exercise judgment without you. If every meaningful decision comes back to the same person, an organization can appear effective while remaining fragile.",
  "Delegating real decisions requires clear authority, feedback, support and a way to escalate difficult cases. Leaders still carry accountability, and relationships and expertise cannot simply be replaced. The opportunity is to build enough capability and context for other people to grow, decide and lead responsibly."
]}
    quote="If everything depends on the leader, the system may be loyal—but it is not yet strong."
    example={{"title":"Read The Person I Developed Developed Me","href":"/books/wisdom-has-no-rank/person-i-developed/"}}
    connections={[
  {
    "title": "Wisdom Has No Rank",
    "href": "/ideas/wisdom-has-no-rank/"
  },
  {
    "title": "Make Knowledge Travel",
    "href": "/ideas/make-knowledge-travel/"
  },
  {
    "title": "Building Human Capacity in the Age of AI",
    "href": "/papers/building-human-capacity/"
  },
  {
    "title": "For Those Who Come After Us",
    "href": "/books/for-those-who-come-after-us/"
  }
]} />;
}
