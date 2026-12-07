import { writingWorks } from "./writing";

type ReadingPath = {
  slug: string;
  title: string;
  question: string;
  introduction: string;
  stops: { prompt: string; href: string; nextConnection: string }[];
  continueHref: string;
  continueLabel: string;
};

const paths: ReadingPath[] = [
  {
    slug: "leadership",
    title: "Leadership & business",
    question: "How do you lead people through change and help them trust their own judgment?",
    introduction: "What does a team need from its leader when the work is changing? Begin with the people facing that change, then look at judgment and the evidence behind a real decision.",
    stops: [
      { prompt: "Help people find their footing", href: "/papers/leadership-as-an-anchor-amid-change/", nextConnection: "Once the team has voiced its concerns, what can a leader ask people to check before they act on an AI answer?" },
      { prompt: "Keep judgment in the room", href: "/papers/critical-thinking-is-king/", nextConnection: "A court pilot puts that habit of checking the evidence to work when document recognition falls short." },
      { prompt: "See what happened in practice", href: "/books/dots/what-did-reality-actually-say/", nextConnection: "The pilot showed what the software could do. What could the people doing the work learn with the time a better tool might save?" },
    ],
    continueHref: "/papers/building-human-capacity/",
    continueLabel: "Go deeper on building human capacity",
  },
  {
    slug: "personal-discovery",
    title: "Personal discovery",
    question: "What did you inherit from the people who raised you? What will you pass on?",
    introduction: "What would you want someone you love to understand about the choices you made? Begin with the reason for the first book, then follow two letters about family and the room each generation needs to find its own way.",
    stops: [
      { prompt: "Begin with a father’s question", href: "/books/for-those-who-come-after-us/prologue/", nextConnection: "Darren imagines his children wishing for one more conversation and writes to his own father about a promise he made." },
      { prompt: "Return to a promise", href: "/letters/bo-oi/", nextConnection: "A son looks back on a promise to his father. As a father himself, he catches how one word can leave a child’s future open." },
      { prompt: "Leave room for a different choice", href: "/letters/the-way-is-not-my-way/", nextConnection: "Follow the letters from a son remembering his parents to a father whose children have choices of their own." },
    ],
    continueHref: "/letters/",
    continueLabel: "Explore the letters",
  },
];

export const readingPaths = paths.map((path) => ({
  ...path,
  stops: path.stops.map((stop) => {
    const work = writingWorks.find((item) => item.href === stop.href);
    if (!work) throw new Error(`Unknown reading-path work: ${stop.href}`);
    return { ...stop, work };
  }),
}));
