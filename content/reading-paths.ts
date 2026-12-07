import { writingWorks } from "./writing";

type ReadingPath = {
  slug: string;
  title: string;
  question: string;
  introduction: string;
  stops: { prompt: string; href: string }[];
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
      { prompt: "Help people find their footing", href: "/papers/leadership-as-an-anchor-amid-change/" },
      { prompt: "Keep judgment in the room", href: "/papers/critical-thinking-is-king/" },
      { prompt: "See what happened in practice", href: "/books/dots/what-did-reality-actually-say/" },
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
      { prompt: "Begin with a father’s question", href: "/books/for-those-who-come-after-us/prologue/" },
      { prompt: "Return to a promise", href: "/letters/bo-oi/" },
      { prompt: "Leave room for a different choice", href: "/letters/the-way-is-not-my-way/" },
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
