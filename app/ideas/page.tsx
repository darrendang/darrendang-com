import Link from "next/link";
import { CollectionGuide, CollectionStructuredData, CollectionTakeaway } from "@/components/CollectionGuide";
import { InteriorPage } from "@/components/InteriorPage";
import { ReadingFragmentLink } from "@/components/ReadingFragmentLink";
import { ideas } from "@/content/seed";
import { pageMetadata } from "@/lib/seo";
import styles from "./ideas.module.css";

const path = "/ideas/";
const title = "Ideas";
const description = "Explore Darren Dang’s ideas through three questions about seeing a problem differently, exercising judgment at work, and passing a lesson on.";

export const metadata = pageMetadata(path, { title: "Ideas for Learning, Leadership and Human Judgment", description });

function ideaStep(slug: string, label: string, connection: string) {
  const idea = ideas.find((entry) => entry.slug === slug);
  if (!idea) throw new Error(`Unknown idea in collection guide: ${slug}`);
  return { href: `/ideas/${slug}/`, title: idea.title, label, connection };
}

const guides = [
  {
    id: "see-a-problem",
    label: "See a problem differently",
    question: "What am I missing?",
    steps: [
      ideaStep("wisdom-has-no-rank", "Listen", "A daughter remembers the rule about phones at dinner differently from her father. Her account gives him a reason to look again."),
      ideaStep("generative-dialogue", "Stay with the difference", "When two accounts differ, asking how each person remembers the moment can change the question they are trying to answer."),
      ideaStep("collect-dots-connect-dots-create-something-new", "Look beyond the room", "That wider search can cross fields, too. People planning a preschool found a familiar tradeoff in a tool from marketing."),
    ],
    example: { href: "/books/for-those-who-come-after-us/connect-the-dots/", title: "Read the preschool planning story in Connect the Dots" },
  },
  {
    id: "make-a-decision",
    label: "Make a decision at work",
    question: "Who should make the call?",
    steps: [
      ideaStep("have-a-north-star", "Name the purpose", "Imagine a team using AI to speed up a service. What is the person waiting for that service actually counting on?"),
      ideaStep("automate-the-repetition-preserve-human-judgment", "Locate the judgment", "The software might prepare a case in seconds. Someone still has to decide whether the evidence is enough to act."),
      ideaStep("leadership-is-not-indispensability", "Give people practice", "If that call always comes back to the boss, which decisions could the team practice making while the leader is still there to help?"),
    ],
    example: { href: "/papers/staying-in-sync/", title: "Follow a case from one team to the next in Staying in Sync" },
  },
  {
    id: "pass-it-forward",
    label: "Pass a lesson on",
    question: "What will help the next person?",
    steps: [
      ideaStep("make-knowledge-travel", "Keep the reasoning", "Alongside a hard decision, leave an account of what you knew and what you weighed. Then someone else can judge whether the lesson fits."),
      ideaStep("living-legacy", "Invite a different answer", "A child who understands why a parent made a choice has more to draw on when it is time to make a choice of their own."),
    ],
    example: { href: "/letters/the-way-is-not-my-way/", title: "Read how changing “when” to “if” opens a choice in The Way Is Not My Way" },
  },
];

export default function IdeasPage() {
  return (
    <InteriorPage path={path} eyebrow="Ideas" title={title} wide>
      <p className={styles.introduction}>Some of these ideas began at our dinner table. Others came from work, from people I learned alongside, and from decisions that made me reconsider what I thought I knew. Here are a few ways into those stories.</p>
      <nav className={styles.jumps} aria-label="Questions to explore">
        {guides.map((guide) => <ReadingFragmentLink key={guide.id} href={`#${guide.id}`}>{guide.label}</ReadingFragmentLink>)}
      </nav>
      {guides.map((guide) => (
        <div className={styles.group} key={guide.id}>
          <CollectionGuide id={guide.id} question={guide.question} steps={guide.steps} />
          <Link className={styles.example} href={guide.example.href}>{guide.example.title}</Link>
        </div>
      ))}
      <CollectionTakeaway href="/writing/#wisdom-and-learning" linkLabel="Follow wisdom and learning through the writing">
        A lesson becomes more useful when another person can question it, try it, and tell you what you missed.
      </CollectionTakeaway>
      <CollectionStructuredData path={path} title={title} description={description} works={guides.flatMap((guide) => guide.steps)} />
    </InteriorPage>
  );
}
