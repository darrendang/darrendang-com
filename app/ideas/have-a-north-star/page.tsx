import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { IdeaDetailPage } from "@/components/IdeaDetailPage";

export const metadata: Metadata = pageMetadata("/ideas/have-a-north-star/", {
  title: "Have a North Star.",
  description: "Explore Darren Dang's distinction between a stable purpose and the routes, plans, and tactics that should remain free to change.",
  alternates: { canonical: "/ideas/have-a-north-star/" },
});

export default function NorthStarIdeaPage() {
  return <IdeaDetailPage path="/ideas/have-a-north-star/"
    eyebrow="Judgment & Purpose"
    title="Have a North Star."
    opening="In a letter about one of my children, I describe catching myself saying when about a future choice. Changing that word to if helped me see a difference between wanting to help my child and assuming I knew the route their life should take."
    paragraphs={[
  "The purpose of passing on what I have learned did not change. The way I expressed it needed to change. A plan is useful as long as it serves the reason we made it.",
  "The same distinction applies at work. In public service, for instance, a new technology or a more efficient process is worthwhile insofar as it helps us serve people better. If the approach stops serving that purpose, we should be willing to reconsider it.",
  "A North Star can guide difficult tradeoffs without prescribing every step. It should be specific enough to make a difference to our choices and open enough for evidence to change our route. My own guiding purpose is to leave those who come after a stronger starting point and the freedom to go farther."
]}
    quote="Change the route without losing the reason for the journey."
    example={{"title":"Read The Way Is Not My Way","href":"/letters/the-way-is-not-my-way/"}}
    connections={[
  {
    "title": "Leadership as an Anchor Amid Change",
    "href": "/papers/leadership-as-an-anchor-amid-change/"
  },
  {
    "title": "A Living Legacy of Wisdom",
    "href": "/ideas/living-legacy/"
  },
  {
    "title": "The Way",
    "href": "/the-way/"
  },
  {
    "title": "The Way Forward",
    "href": "/the-way-forward/"
  }
]} />;
}
