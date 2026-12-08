import { notFound } from "next/navigation";
import { IdeaDetailPage } from "@/components/IdeaDetailPage";

export function generateStaticParams() {
  return [{ slug: "living-legacy" }, { slug: "wisdom-has-no-rank" }];
}

export default async function IdeaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "living-legacy") return <IdeaDetailPage path="/ideas/living-legacy/"
    eyebrow="Legacy & Stewardship"
    title="A Living Legacy of Wisdom."
    opening="When my mother died in 2004, I tried to put into five words what my parents had given me: Lễ, Nghĩa, Nhân, Tín and Chí. More than twenty years later, as I wrote For Those Who Come After Us, I found myself asking much the same question about my own life."
    paragraphs={[
  "My parents gave me values, but they also gave me the strength to make choices they would not necessarily have made. That is what I hope to offer my children. Some of what I learned may be useful to them. Some may need to change.",
  "The stories behind a lesson matter as much as the lesson itself. They preserve who taught us, what we were facing, what we misunderstood and what we learned afterward. Many of those stories belong to other people too. Preserving them does not give me the right to share them all.",
  "I have come to think of this work as stewardship rather than ownership. I want to pass on a way of thinking, not a set of finished answers."
]}
    quote="Each generation should inherit a stronger starting point, not a narrower future."
    example={{"title":"Read Bố Mẹ: What You Built Together","href":"/letters/bo-me/"}}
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
    "title": "Have a North Star",
    "href": "/ideas/have-a-north-star/"
  },
  {
    "title": "Browse the books",
    "href": "/books/"
  }
]} />;
  if (slug === "wisdom-has-no-rank") return <IdeaDetailPage path="/ideas/wisdom-has-no-rank/"
    eyebrow="Leadership & Intergenerational Learning"
    title="Wisdom Has No Rank."
    opening="My daughter Madison introduced a no-electronics rule for family dinners. Years later, when we talked about it for Wisdom Has No Rank, she remembered me following that rule less faithfully than I remembered."
    paragraphs={[
  "It was tempting to keep the version that made me look like the more disciplined parent. But her memory was worth hearing, even if neither of us could establish every detail. Otherwise, I would have been asking for confirmation rather than feedback.",
  "Experience gives us a map of what we have seen, the mistakes we have made and the consequences we remember. Someone who follows us may encounter a part of the terrain we never saw. That is true in a family, in a mentoring relationship and in an organization.",
  "Rank still has a purpose. Parents have responsibilities children do not, expertise matters, and some decisions belong to designated roles. None of that makes the observations of someone younger or more junior less worthy of consideration."
]}
    quote="The people who go before us give us a map. The people who come after us show us where the map is incomplete."
    example={{"title":"Read the Wisdom Has No Rank prologue","href":"/books/wisdom-has-no-rank/prologue-excerpt/"}}
    connections={[
  {
    "title": "The Person I Developed Developed Me",
    "href": "/books/wisdom-has-no-rank/person-i-developed/"
  },
  {
    "title": "Wisdom Has No Rank (the book)",
    "href": "/books/wisdom-has-no-rank/"
  },
  {
    "title": "Leadership Is Not Indispensability",
    "href": "/ideas/leadership-is-not-indispensability/"
  },
  {
    "title": "Make Knowledge Travel",
    "href": "/ideas/make-knowledge-travel/"
  }
]} />;
  notFound();
}
