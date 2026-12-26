import { books, ideas } from "./seed";

export const writingFormats = ["Book", "Excerpt", "Letter", "Paper", "Idea"] as const;
export type WritingFormat = (typeof writingFormats)[number];

export type WritingWork = {
  href: string;
  title: string;
  summary: string;
  takeaway?: string;
  format: WritingFormat;
  detail: string;
  publishedOn?: string;
  readingMinutes?: number;
};

type WorkListing = Omit<WritingWork, "format">;

// Order within papers and letters is editorial. Each listing points to its public reading page.
const papers: WorkListing[] = [
  {
    href: "/papers/leadership-as-an-anchor-amid-change/",
    publishedOn: "2026-12-06",
    readingMinutes: 5,
    title: "Leadership as an Anchor Amid Change",
    summary: "Two people can hear the same announcement about AI and imagine very different futures. What does each need from a leader?",
    takeaway: "When an AI announcement excites one employee and worries another, a leader can start by asking each what they think will change.",
    detail: "The Way Papers · Foundation",
  },
  {
    href: "/papers/critical-thinking-is-king/",
    publishedOn: "2026-12-03",
    readingMinutes: 5,
    title: "Critical Thinking Is King",
    summary: "A short essay on using AI to question assumptions, weigh evidence, and exercise independent judgment.",
    takeaway: "Before acting on an AI answer, ask what evidence supports it and what would make you change your mind.",
    detail: "The Way Papers · Foundation",
  },
  {
    href: "/papers/building-human-capacity/",
    publishedOn: "2026-12-03",
    readingMinutes: 33,
    title: "Building Human Capacity in the Age of AI",
    summary: "What could a team do with the time automation gives back? A framework for reinvesting that time in people and the work they do.",
    takeaway: "The hours an AI tool saves become valuable when someone gets the time and support to learn work they could not do before.",
    detail: "The Way Papers · Framework",
  },
  {
    href: "/papers/staying-in-sync/",
    publishedOn: "2026-11-15",
    readingMinutes: 11,
    title: "Staying in Sync",
    summary: "A hypothetical public pension example illustrates what can happen when AI speeds up one step and the people receiving the work need more time.",
    takeaway: "To see whether automation helped, follow one case all the way to the person waiting for an answer.",
    detail: "The Way Papers · Framework",
  },
  {
    href: "/papers/building-agency-before-agents/",
    publishedOn: "2026-10-14",
    readingMinutes: 37,
    title: "Building Agency Before Agents",
    summary: "What should an organization be ready to oversee before it gives an AI agent authority to act?",
    takeaway: "Before giving an AI agent permission to act, decide who can see what it did, stop it, and answer for the outcome.",
    detail: "The Way Papers · Framework",
  },
  {
    href: "/papers/from-ai-experiments-to-institutional-capability/",
    readingMinutes: 9,
    title: "From AI Experiments to Institutional Capability",
    summary: "Questions for public pension boards and executive leaders deciding where AI can serve their members and earn their trust.",
    takeaway: "A pension board can judge an AI pilot by the service members receive and by who will answer for it when something goes wrong.",
    detail: "Applied paper · Public-sector AI",
  },
];

const letters: WorkListing[] = [
  {
    href: "/letters/to-madison-the-light-you-bring/",
    title: "To Madison: The Light You Bring",
    publishedOn: "2026-12",
    readingMinutes: 4,
    summary: "A birthday letter celebrating a daughter's faith, courage and kindness, with a slideshow and three musical interpretations.",
    takeaway: "The love a daughter gives to others is also love she deserves to receive.",
    detail: "Family letter, video and songs",
  },
  {
    href: "/letters/to-zachary-phi-tam/",
    title: "To Zachary: Phi Tâm",
    publishedOn: "2026-12",
    readingMinutes: 3,
    summary: "A father writes to his firstborn son about a name that honors two generations and a life that belongs to him.",
    takeaway: "A name carries an inheritance; the life lived in that name belongs to the person who received it.",
    detail: "Family letter and song",
  },
  {
    href: "/letters/know-where-you-came-from-then-keep-going/",
    publishedOn: "2026-11-12",
    readingMinutes: 4,
    title: "Know Where You Came From. Then Keep Going.",
    summary: "Returning to letters written after losing both parents, and asking what it means to honor the past while leaving the future open.",
    takeaway: "Knowing what your parents carried can help you decide what belongs in the life you are building.",
    detail: "Letter 002",
  },
  {
    href: "/letters/the-way-is-not-my-way/",
    publishedOn: "2026-10-14",
    readingMinutes: 4,
    title: "The Way Is Not My Way",
    summary: "A father hears himself say “when” about a child’s future. Changing the word to “if” changes the question.",
    takeaway: "A father changes “when” to “if” and leaves his child room to choose a different future.",
    detail: "Letter 001",
  },
  {
    href: "/letters/why-these-letters/",
    title: "Why These Letters",
    summary: "Why put a question on paper while you are still working out what you think?",
    takeaway: "A letter leaves room to return to a question when a child, a colleague, or a new experience changes the answer.",
    detail: "Introduction",
  },
  {
    href: "/letters/bo-oi/",
    readingMinutes: 6,
    title: "Bố Ơi",
    summary: "A letter for Darren’s father, revisiting a promise made twenty-five years earlier, with original songs in Vietnamese and English.",
    takeaway: "Twenty-five years after making a promise to his father, a son asks how that promise shows up in the way he lives.",
    detail: "Family letter and songs",
  },
  {
    href: "/letters/me-oi/",
    title: "Mẹ Ơi",
    summary: "A letter for Darren’s mother, the five words he carried from her, and songs in Vietnamese and English.",
    takeaway: "The five words Darren chose after his mother died took on new meaning as he raised children of his own.",
    detail: "Family letter and songs",
  },
  {
    href: "/letters/bo-me/",
    title: "Bố Mẹ",
    summary: "A letter to both parents about their marriage and what they built together.",
    takeaway: "Some of what children inherit can only be understood by looking at the life their parents built together.",
    detail: "Family letter",
  },
  {
    href: "/letters/the-way-was-us/",
    title: "To Chrystina — The Way Was Us",
    summary: "A birthday letter and two recordings for Chrystina about marriage, family, and a life built together.",
    takeaway: "Behind the lessons Darren hopes to pass on is the life he and Chrystina built together.",
    detail: "Family letter and song",
  },
  {
    href: "/letters/to-nathan-the-way-you-see/",
    title: "To Nathan: The Way You See",
    summary: "A father writes to his son about finding his own voice and what his way of seeing has taught him.",
    takeaway: "Listening to how Nathan sees the world becomes part of what his father has to learn.",
    detail: "Family letter and song",
  },
  {
    href: "/letters/the-watch-goes-on/",
    title: "The Watch Goes On",
    summary: "A tribute to Rear Admiral Robert C. Nowakowski and the example he gave a younger generation.",
    takeaway: "A retirement ceremony gives a young flag bearer a place in the story of service the admiral is passing on.",
    detail: "Letter and tribute",
  },
];

const excerpts: WorkListing[] = [
  { href: "/books/for-those-who-come-after-us/prologue/", readingMinutes: 1, title: "When You Need Me", detail: "For Those Who Come After Us · Prologue", summary: "A father writes for the day his children have a question and he is no longer there to answer." },
  { href: "/books/for-those-who-come-after-us/connect-the-dots/", title: "Connect the Dots", detail: "For Those Who Come After Us · Chapter 9", summary: "How a tool from a marketing class helped people choose between competing plans for a preschool system." },
  { href: "/books/for-those-who-come-after-us/integrity-when-it-costs-something/", title: "Integrity When It Costs Something", detail: "For Those Who Come After Us · Chapter 18", summary: "A chapter about integrity and the decisions that put it to the test." },
  { href: "/books/for-those-who-come-after-us/chapter-29-excerpt/", title: "What I Hope You Keep. What I Hope You Change.", detail: "For Those Who Come After Us · Chapter 29", summary: "What should children feel free to keep, question, or change in what they inherit?" },
  { href: "/books/wisdom-has-no-rank/prologue-excerpt/", title: "The Correction I Almost Left Out", detail: "Wisdom Has No Rank · Prologue", summary: "A daughter remembers a family dinner rule differently, and her correction finds its way into the book." },
  { href: "/books/wisdom-has-no-rank/person-i-developed/", title: "The Person I Developed Developed Me", detail: "Wisdom Has No Rank · Chapter 13", summary: "A former mentee becomes the person his mentor needs to learn from." },
  { href: "/books/wisdom-has-no-rank/the-word-english-could-not-hold/", title: "The Word English Could Not Hold", detail: "Wisdom Has No Rank · Part V", summary: "What the Vietnamese word Nghĩa can carry about family, language, and memory." },
  { href: "/books/dots/the-idea-that-did-not-belong/", title: "The Idea That Did Not Belong", detail: "D.O.T.S. · Prologue", summary: "A question about preschool planning leads to an unexpected idea from marketing." },
  { href: "/books/dots/who-has-no-choice-but-to-be-good-at-this/", title: "Who Has No Choice But to Be Good at This?", detail: "D.O.T.S. · Book excerpt", summary: "Looking outside your own field for people who have already had to solve a similar problem." },
  { href: "/books/dots/what-did-reality-actually-say/", readingMinutes: 1, title: "What Did Reality Actually Say?", detail: "D.O.T.S. · Chapter 15", summary: "A court automation pilot fell short. What did the test actually establish, and what should change?" },
  { href: "/the-way-forward/prologue/", title: "The Way Was Never the Destination", detail: "The Way Forward · Prologue", summary: "A compass, a stronger starting point, and the freedom to choose your direction." },
];

export const writingWorks: WritingWork[] = [
  ...papers.map((work) => ({ ...work, format: "Paper" as const })),
  ...letters.map((work) => ({ ...work, format: "Letter" as const })),
  ...books.map((book) => ({
    href: book.href,
    title: book.title,
    summary: book.summary,
    takeaway: book.takeaway,
    format: "Book" as const,
    detail: book.subtitle,
  })),
  ...ideas.map((idea) => ({
    href: `/ideas/${idea.slug}/`,
    title: idea.title,
    summary: idea.summary,
    takeaway: idea.takeaway,
    format: "Idea" as const,
    detail: idea.topic,
  })),
  ...excerpts.map((work) => ({ ...work, format: "Excerpt" as const })),
];

// Only sourced publication dates enter chronological discovery.
export function newestDatedWorks(works: readonly WritingWork[]) {
  return works.filter(work => work.publishedOn).sort((a, b) => (b.publishedOn ?? "").localeCompare(a.publishedOn ?? "") || a.title.localeCompare(b.title, "en"));
}
export function publicationDateLabel(date: string) {
  // Family letters may intentionally disclose only the publication month.
  if (/^\d{4}-\d{2}$/.test(date)) return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", timeZone: "UTC" }).format(new Date(date + "-01T00:00:00Z"));
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));
}
