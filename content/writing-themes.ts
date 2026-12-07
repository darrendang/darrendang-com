import { writingWorks, type WritingWork } from "./writing";

type ThemeStep = {
  label: string;
  connection: string;
  work: WritingWork;
};

export type WritingTheme = {
  id: string;
  title: string;
  question: string;
  searchTitle: string;
  answer: string;
  context: string;
  bridge: { themeId: string; explanation: string };
  takeaway: string;
  steps: [ThemeStep, ThemeStep, ThemeStep];
  furtherWorks: WritingWork[];
};

export function themesForWork(href: string): WritingTheme[] {
  return writingThemes.filter((theme) =>
    theme.steps.some((step) => step.work.href === href)
    || theme.furtherWorks.some((entry) => entry.href === href),
  );
}

function work(href: string): WritingWork {
  const entry = writingWorks.find((item) => item.href === href);
  if (!entry) throw new Error(`Unknown writing theme work: ${href}`);
  return entry;
}

// Each sequence is an editorial reading order. The first stop is the featured work.
export const writingThemes: WritingTheme[] = [
  {
    id: "family-and-legacy",
    searchTitle: "Family, Inherited Wisdom and Legacy",
    answer: "Family legacy is more than preserving stories. Knowing the people, choices and circumstances behind a lesson helps the next generation decide what to carry forward and what to change.",
    context: "A word in a letter can hold a lifetime of context. The three readings follow one such word from a mother's life, through a son's reflection, to the choices his children will make. The connection is an invitation to examine inheritance, not an obligation to repeat it.",
    bridge: { themeId: "judgment-and-agency", explanation: "The family question becomes a question of agency: when does advice give someone a stronger starting point, and when does it begin to decide for them?" },
    title: "Family & legacy",
    question: "What do we keep from the people who raised us?",
    takeaway: "A parent can leave us words we spend years learning how to live.",
    steps: [
      {
        label: "Remember",
        work: work("/letters/me-oi/"),
        connection: "A son returns to five Vietnamese words he wrote down after his mother died. Two songs accompany the letter.",
      },
      {
        label: "Look closer",
        work: work("/books/wisdom-has-no-rank/the-word-english-could-not-hold/"),
        connection: "One of those words, Nghĩa, leads to a harder question. How do you honor someone in the choices you make after they are gone?",
      },
      {
        label: "Choose what to keep",
        work: work("/letters/know-where-you-came-from-then-keep-going/"),
        connection: "Rereading the old letters opens up a choice for the next generation about what to carry forward and what to change.",
      },
    ],
    furtherWorks: [
      work("/letters/bo-oi/"),
      work("/letters/bo-me/"),
      work("/letters/the-way-was-us/"),
      work("/books/for-those-who-come-after-us/"),
      work("/books/for-those-who-come-after-us/prologue/"),
      work("/ideas/living-legacy/"),
      work("/the-way-forward/"),
    ],
  },
  {
    id: "wisdom-and-learning",
    searchTitle: "Wisdom, Teachability and Lifelong Learning",
    answer: "Wisdom has no rank. A child, a colleague or a former mentee can notice something an experienced person has missed. Listening to a correction makes learning possible at every stage of life.",
    context: "Notice what changes in the two stories below. A daughter's recollection and a former mentee's judgment each expose a different limit of experience. Their insights are worth considering on their merits, not because of their place in a hierarchy.",
    bridge: { themeId: "leadership-and-people", explanation: "The Person I Developed Developed Me also belongs to the leadership theme. The story asks what a leader can learn when someone else takes responsibility." },
    title: "Wisdom & learning",
    question: "Who sees something you have missed?",
    takeaway: "A daughter at dinner and a former mentee at work can each change what an experienced person thinks they know.",
    steps: [
      {
        label: "Hear a correction",
        work: work("/books/wisdom-has-no-rank/prologue-excerpt/"),
        connection: "Darren remembers following the family rule about phones at dinner. His daughter remembers him picking his phone back up.",
      },
      {
        label: "Watch someone else lead",
        work: work("/books/wisdom-has-no-rank/person-i-developed/"),
        connection: "At work the roles reverse again. A former mentee sees promise in an employee Darren had struggled to manage.",
      },
      {
        label: "Reconsider who can teach",
        work: work("/ideas/wisdom-has-no-rank/"),
        connection: "Read the two stories alongside an idea they share. Someone with less seniority can see the part of a situation that experience led you to overlook.",
      },
    ],
    furtherWorks: [
      work("/books/wisdom-has-no-rank/"),
      work("/letters/to-nathan-the-way-you-see/"),
      work("/ideas/generative-dialogue/"),
      work("/books/the-making-of-the-way/"),
    ],
  },
  {
    id: "connection-and-creation",
    searchTitle: "Connecting Ideas and Creating Across Disciplines",
    answer: "Connecting ideas starts with finding a similar underlying problem in another setting. Adapt what transfers, recognize where the analogy fails, then test whether the new approach helps in practice.",
    context: "A preschool planning question and a court technology pilot demonstrate different parts of the process. The first looks beyond the usual field for possibilities; the second asks what evidence can establish about a particular solution. A useful idea still has to meet reality.",
    bridge: { themeId: "technology-and-institutions", explanation: "What Did Reality Actually Say? also helps frame technology decisions. A pilot tells us about the conditions it tested, not every possible use of a tool." },
    title: "Connection & creation",
    question: "Where else has someone had to solve a problem like yours?",
    takeaway: "An idea from another field earns its place when it helps people make a real decision and holds up in practice.",
    steps: [
      {
        label: "Borrow an idea",
        work: work("/books/dots/the-idea-that-did-not-belong/"),
        connection: "A tool from marketing helps preschool planners weigh choices about the school day, the children they can serve, and the money available.",
      },
      {
        label: "Find the resemblance",
        work: work("/books/dots/who-has-no-choice-but-to-be-good-at-this/"),
        connection: "The preschool story suggests where to look next. Which people face the same tradeoff often enough to have learned something about it?",
      },
      {
        label: "Test the fit",
        work: work("/books/dots/what-did-reality-actually-say/"),
        connection: "A court tests software for recognizing documents. When the pilot falls short, the team has to work out which claims the evidence supports.",
      },
    ],
    furtherWorks: [
      work("/books/for-those-who-come-after-us/connect-the-dots/"),
      work("/books/dots/"),
      work("/ideas/collect-dots-connect-dots-create-something-new/"),
      work("/ideas/generative-dialogue/"),
    ],
  },
  {
    id: "judgment-and-agency",
    searchTitle: "Human Agency and Independent Judgment",
    answer: "Human agency is the ability and responsibility to make choices. Advice, evidence and AI can inform a decision, but people must retain the authority appropriate to their role and remain accountable for delegated actions.",
    context: "A parent, a team leader and an organization each face a boundary of responsibility. Their situations are different: a child's own life is not a delegated task, and an AI system is not a person. Reading them together helps clarify who may decide and what support should remain available.",
    bridge: { themeId: "technology-and-institutions", explanation: "Building Agency Before Agents also belongs to technology and institutions. It extends the delegation question to oversight, correction and organizational responsibility." },
    title: "Judgment & agency",
    question: "Whose decision is it to make?",
    takeaway: "A child can choose a different future, a team can act without its leader, and people still answer for the decisions they delegate to AI.",
    steps: [
      {
        label: "Leave a choice open",
        work: work("/letters/the-way-is-not-my-way/"),
        connection: "A father catches himself saying “when” about his child’s future. Changing it to “if” gives the choice back.",
      },
      {
        label: "Give people practice",
        work: work("/ideas/leadership-is-not-indispensability/"),
        connection: "Move that question into a team. What decisions can people practice making today so they can act when the leader is away?",
      },
      {
        label: "Set limits on delegation",
        work: work("/papers/building-agency-before-agents/"),
        connection: "Delegating to an AI agent changes the question. People still need to set its limits, oversee its actions, and know when to intervene.",
      },
    ],
    furtherWorks: [
      work("/papers/critical-thinking-is-king/"),
      work("/books/for-those-who-come-after-us/integrity-when-it-costs-something/"),
      work("/books/for-those-who-come-after-us/chapter-29-excerpt/"),
      work("/the-way-forward/prologue/"),
      work("/ideas/have-a-north-star/"),
      work("/letters/why-these-letters/"),
    ],
  },
  {
    id: "leadership-and-people",
    searchTitle: "Leadership, Change and Human Capacity",
    answer: "Leadership through change means helping people develop the judgment and skills to act responsibly. Time recovered through technology can be reinvested in learning rather than treated only as a productivity gain.",
    context: "An announcement about AI may mean opportunity to one employee and uncertainty to another. The readings connect listening to those concerns, making room for development and sharing the reasoning behind the work so that colleagues can use it.",
    bridge: { themeId: "wisdom-and-learning", explanation: "The Person I Developed Developed Me connects leadership with teachability. A leader can learn from the people they have helped develop." },
    title: "Leadership & people",
    question: "How can a team grow more capable as its work changes?",
    takeaway: "Time saved on a routine task can become time for someone to learn a skill and teach it to a colleague.",
    steps: [
      {
        label: "Listen to the team",
        work: work("/papers/leadership-as-an-anchor-amid-change/"),
        connection: "Two employees hear about the same AI tool. One sees a chance to learn, while the other wonders whether twenty years of experience still counts.",
      },
      {
        label: "Give learning time",
        work: work("/papers/building-human-capacity/"),
        connection: "Imagine an analyst who could prepare a report in hours instead of days. What would their manager give them time to learn?",
      },
      {
        label: "Share the reasoning",
        work: work("/ideas/make-knowledge-travel/"),
        connection: "A colleague can use what the analyst learns if the reasoning, the evidence, and the limits of the answer travel with it.",
      },
    ],
    furtherWorks: [
      work("/letters/the-watch-goes-on/"),
      work("/books/wisdom-has-no-rank/person-i-developed/"),
      work("/ideas/leadership-is-not-indispensability/"),
    ],
  },
  {
    id: "technology-and-institutions",
    searchTitle: "Responsible AI and Institutional Transformation",
    answer: "Responsible AI adoption depends on more than the speed of a tool. People, processes and technology need to work together so that faster tasks lead to better service, with clear authority to review and correct decisions.",
    context: "The pension scenario in Staying in Sync is hypothetical. It illustrates why drafting more replies does not necessarily reduce the time a member waits for a verified answer. The readings move from that handoff to judgment and the questions a board can ask before expanding an AI service.",
    bridge: { themeId: "judgment-and-agency", explanation: "Building Agency Before Agents asks who can oversee, intervene in and answer for a delegated action. The institutional question is inseparable from the judgment boundary." },
    title: "Technology & institutions",
    question: "When does faster work become better service?",
    takeaway: "A faster step helps the people waiting for a service only when the next team can review the work and act on it.",
    steps: [
      {
        label: "Follow the handoff",
        work: work("/papers/staying-in-sync/"),
        connection: "An AI tool can prepare cases faster than a reviewer can check them. Follow a case to the person who gets it next.",
      },
      {
        label: "Locate the decision",
        work: work("/ideas/automate-the-repetition-preserve-human-judgment/"),
        connection: "At that handoff, which checks repeat from case to case, and who takes responsibility when an exception needs judgment?",
      },
      {
        label: "Look at the institution",
        work: work("/papers/from-ai-experiments-to-institutional-capability/"),
        connection: "The same question reaches a pension board deciding which AI experiments can become a service its members can trust.",
      },
    ],
    furtherWorks: [
      work("/papers/building-agency-before-agents/"),
      work("/papers/building-human-capacity/"),
      work("/books/dots/what-did-reality-actually-say/"),
    ],
  },
];

// Permanent public addresses complement the existing Writing map fragments.
export function themePagePath(id: string) {
  return `/writing/${id}/`;
}
