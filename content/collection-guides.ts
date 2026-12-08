import { writingWorks } from "./writing";

function readingStep(href: string, label: string, connection: string) {
  const work = writingWorks.find((entry) => entry.href === href);
  if (!work) throw new Error(`Unknown public work in a collection guide: ${href}`);
  return { href, title: work.title, label, connection };
}

export const letterGuide = [
  readingStep(
    "/letters/bo-me/",
    "The son",
    "Looking at his parents together, Darren sees a part of his inheritance he missed when he wrote to each of them separately.",
  ),
  readingStep(
    "/letters/the-way-is-not-my-way/",
    "The father · Letter 001",
    "As a father, Darren hears himself say “when” about a child’s future. Changing the word to “if” gives the child room to choose.",
  ),
  readingStep(
    "/letters/know-where-you-came-from-then-keep-going/",
    "The reader · Letter 002",
    "Darren keeps the words he wrote after losing his parents even as his understanding changes. What might you hear differently in an old family letter today?",
  ),
];

export const paperGuide = [
  readingStep(
    "/papers/building-agency-before-agents/",
    "Longer paper · Delegation",
    "Start with a decision you might delegate. Who can authorize an AI agent to act, see what it did, and stop it if something goes wrong?",
  ),
  readingStep(
    "/papers/staying-in-sync/",
    "Longer paper · Workflow",
    "An AI tool prepares a case in minutes. Now follow it to the reviewer. If the file joins a longer queue, what did the member waiting for an answer gain?",
  ),
  readingStep(
    "/papers/building-human-capacity/",
    "Longer paper · Human development",
    "Suppose the team really does save those hours. Who gets time to learn a harder part of the job, coach a colleague, or make the service better?",
  ),
];

export const foundationEssays = [
  readingStep(
    "/papers/critical-thinking-is-king/",
    "Short essay · Judgment",
    "Use some of that time to examine an AI answer together. Which assumption would change the decision if it turned out to be wrong?",
  ),
  readingStep(
    "/papers/leadership-as-an-anchor-amid-change/",
    "Short essay · Leadership",
    "A new tool gives one colleague room to try something harder and leaves another wondering whether their experience still counts. What does each need from a leader?",
  ),
];

export const appliedPaper = readingStep(
  "/papers/from-ai-experiments-to-institutional-capability/",
  "For public pension boards",
  "A board considering an AI pilot can ask what will improve for members, how it will tell, and who will answer for the result.",
);
