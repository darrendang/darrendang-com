import { writingWorks } from "./writing";

// Keys and destinations are public catalog addresses. Each sentence explains the editorial connection.
const connections: Record<string, { to: string; connection: string }> = {
  "/letters/know-where-you-came-from-then-keep-going/": {
    to: "/books/for-those-who-come-after-us/chapter-29-excerpt/",
    connection: "Darren keeps the letters he wrote in grief, then asks his children which of his beliefs their own lives might give them reason to change.",
  },
  "/letters/the-way-is-not-my-way/": {
    to: "/letters/know-where-you-came-from-then-keep-going/",
    connection: "Another letter returns to what my parents taught me and what my children may choose to carry forward or change.",
  },
  "/letters/why-these-letters/": {
    to: "/books/wisdom-has-no-rank/prologue-excerpt/",
    connection: "Madison’s account of the dinner rule shows what can happen when a father invites his children to question the story he remembers.",
  },
  "/letters/bo-oi/": {
    to: "/letters/me-oi/",
    connection: "After returning to the promise I made to my father, I return to the memories of my mother and the words she left with me.",
  },
  "/letters/me-oi/": {
    to: "/books/wisdom-has-no-rank/the-word-english-could-not-hold/",
    connection: "The chapter takes one of those five words, Nghĩa, and asks what it means to honor a mother in the way you raise your own children.",
  },
  "/letters/bo-me/": {
    to: "/letters/the-way-was-us/",
    connection: "Darren watched his parents dancing at his wedding, and years later his children watched him and Chrystina renew their vows.",
  },
  "/letters/the-way-was-us/": {
    to: "/ideas/living-legacy/",
    connection: "When three children watch their parents renew their vows, what might each carry into a life of their own from that same promise?",
  },
  "/letters/to-madison-the-light-you-bring/": {
    to: "/letters/to-zachary-phi-tam/",
    connection: "Another birthday letter celebrates a son's name and the life he is making his own.",
  },
  "/letters/to-zachary-phi-tam/": {
    to: "/letters/me-oi/",
    connection: "The name Phi Tâm carries the memory of both grandparents. The letter to my mother tells how that name came to be.",
  },
  "/letters/to-nathan-the-way-you-see/": {
    to: "/books/for-those-who-come-after-us/integrity-when-it-costs-something/",
    connection: "The chapter tells the story behind the letter’s quiet act of integrity, including why Nathan wanted his teacher to take back quiz points he could have kept.",
  },
  "/letters/the-watch-goes-on/": {
    to: "/letters/the-way-is-not-my-way/",
    connection: "Nathan carried the flag at an admiral’s retirement with his own future still open, a distinction his father hears in the difference between “when” and “if.”",
  },
  "/papers/leadership-as-an-anchor-amid-change/": {
    to: "/papers/building-human-capacity/",
    connection: "A manager who has heard the team’s worries about AI faces a practical choice when a monthly report that took two days could take two hours.",
  },
  "/papers/critical-thinking-is-king/": {
    to: "/books/dots/what-did-reality-actually-say/",
    connection: "After questioning what falling transaction counts say about staffing, see what a court team could conclude when its document software fell short.",
  },
  "/papers/building-human-capacity/": {
    to: "/ideas/make-knowledge-travel/",
    connection: "If an analyst learns to spot a problem in a financial report, what evidence would a colleague need to recognize it next month?",
  },
  "/papers/staying-in-sync/": {
    to: "/ideas/automate-the-repetition-preserve-human-judgment/",
    connection: "When a draft pension reply misses a service-credit correction, who should catch the exception and decide what the member needs to hear?",
  },
  "/papers/building-agency-before-agents/": {
    to: "/papers/staying-in-sync/",
    connection: "How much authority would you give an assistant that could draft a hundred pension replies a day if your staff could check forty?",
  },
  "/papers/from-ai-experiments-to-institutional-capability/": {
    to: "/books/dots/who-has-no-choice-but-to-be-good-at-this/",
    connection: "When a pension board weighs which AI pilots to keep funding, it can borrow an investor’s habit of revisiting earlier commitments as the evidence changes.",
  },
  "/books/for-those-who-come-after-us/": {
    to: "/letters/why-these-letters/",
    connection: "The book gathers lessons for Darren’s children, and the letters give him somewhere to revisit those lessons when his children teach him something new.",
  },
  "/books/wisdom-has-no-rank/": {
    to: "/books/dots/who-has-no-choice-but-to-be-good-at-this/",
    connection: "The search for an unexpected teacher takes a technology leader to investors who also have to decide where scarce resources should go.",
  },
  "/books/dots/": {
    to: "/books/for-those-who-come-after-us/connect-the-dots/",
    connection: "The book asks which ideas travel well, and the preschool story shows three groups weighing their choices with a tool borrowed from marketing.",
  },
  "/books/the-making-of-the-way/": {
    to: "/books/wisdom-has-no-rank/prologue-excerpt/",
    connection: "One interview shows how a book changed in conversation when Madison challenged her father’s memory of who followed the dinner rule.",
  },
  "/the-way-forward/": {
    to: "/letters/the-way-is-not-my-way/",
    connection: "The book leaves the reader free to choose a direction, and the letter catches the moment a father heard himself choosing one for his child.",
  },
  "/books/for-those-who-come-after-us/prologue/": {
    to: "/letters/bo-oi/",
    connection: "Darren imagines his children wishing for one more conversation and writes to his own father to ask whether he kept his promise.",
  },
  "/books/for-those-who-come-after-us/connect-the-dots/": {
    to: "/ideas/collect-dots-connect-dots-create-something-new/",
    connection: "The preschool planners borrowed a way to compare product features, and the idea invites you to look for a similar tradeoff outside your own field.",
  },
  "/books/for-those-who-come-after-us/integrity-when-it-costs-something/": {
    to: "/ideas/have-a-north-star/",
    connection: "When Nathan gave back quiz points, he had to decide which mattered more to him, the score or how he had earned it.",
  },
  "/books/for-those-who-come-after-us/chapter-29-excerpt/": {
    to: "/letters/me-oi/",
    connection: "The five words Darren offers his children here appear in his letter to his mother, where he remembers what each one looked like in her life.",
  },
  "/books/wisdom-has-no-rank/prologue-excerpt/": {
    to: "/books/wisdom-has-no-rank/person-i-developed/",
    connection: "Madison spots what her father missed at dinner, and a former mentee sees promise in an employee Darren had struggled to manage.",
  },
  "/books/wisdom-has-no-rank/person-i-developed/": {
    to: "/ideas/wisdom-has-no-rank/",
    connection: "What else might an experienced leader miss if a former mentee could see promise in an employee his mentor had struggled to manage?",
  },
  "/books/wisdom-has-no-rank/the-word-english-could-not-hold/": {
    to: "/letters/know-where-you-came-from-then-keep-going/",
    connection: "Nghĩa helped Darren name what he owed his mother, and rereading his old letters made him ask what his own children should feel free to change.",
  },
  "/books/dots/the-idea-that-did-not-belong/": {
    to: "/books/dots/who-has-no-choice-but-to-be-good-at-this/",
    connection: "Marketing gave preschool planners a way to compare competing priorities, much as investing gave a technology leader a way to think about scarce resources.",
  },
  "/books/dots/who-has-no-choice-but-to-be-good-at-this/": {
    to: "/books/dots/what-did-reality-actually-say/",
    connection: "Asking what experts measure after a decision leads to a court pilot where document recognition fell short of what the team needed.",
  },
  "/books/dots/what-did-reality-actually-say/": {
    to: "/papers/from-ai-experiments-to-institutional-capability/",
    connection: "The court found a limit to what its software could do, and the pension paper asks what even a successful pilot proves about serving members reliably.",
  },
  "/the-way-forward/prologue/": {
    to: "/books/for-those-who-come-after-us/chapter-29-excerpt/",
    connection: "The prologue imagines a reader keeping a question and discarding the answer, and the earlier chapter invites Darren’s children to question beliefs he still holds.",
  },
  "/ideas/generative-dialogue/": {
    to: "/books/wisdom-has-no-rank/prologue-excerpt/",
    connection: "A conversation about phones at dinner changed the story Darren told when his daughter remembered him picking his phone back up.",
  },
  "/ideas/collect-dots-connect-dots-create-something-new/": {
    to: "/books/dots/the-idea-that-did-not-belong/",
    connection: "A question from marketing helped preschool planners weigh a longer school day against how many children they could serve.",
  },
  "/ideas/living-legacy/": {
    to: "/books/for-those-who-come-after-us/chapter-29-excerpt/",
    connection: "After naming five things his parents gave him, Darren asks his children which of his own beliefs they might have reason to change.",
  },
  "/ideas/automate-the-repetition-preserve-human-judgment/": {
    to: "/papers/from-ai-experiments-to-institutional-capability/",
    connection: "When a score helps a pension board organize the evidence on an AI pilot, who decides whether to expand it?",
  },
  "/ideas/wisdom-has-no-rank/": {
    to: "/letters/to-nathan-the-way-you-see/",
    connection: "In Nathan’s room, his parents saw walls, shelves and pictures separately until he showed them how the pieces fit together.",
  },
  "/ideas/make-knowledge-travel/": {
    to: "/books/the-making-of-the-way/",
    connection: "In the making of the books, keeping the original account alongside later corrections lets a reader see why an interpretation changed.",
  },
  "/ideas/have-a-north-star/": {
    to: "/the-way-forward/prologue/",
    connection: "The prologue asks what a compass can offer a child who may keep a parent’s question and find a different answer.",
  },
  "/ideas/leadership-is-not-indispensability/": {
    to: "/papers/building-agency-before-agents/",
    connection: "When an AI assistant uses an outdated retirement policy, who on the team can recognize the exception and stop the mistake?",
  },
};

const catalog = new Map(writingWorks.map((work) => [work.href, work]));

export function writingConnectionFor(path: string) {
  const entry = connections[path];
  if (!entry) return undefined;
  const work = catalog.get(entry.to);
  if (!work) throw new Error(`Unknown connected work from ${path}: ${entry.to}`);
  return { work, connection: entry.connection };
}
