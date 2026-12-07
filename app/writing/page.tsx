import { WritingCollection } from "@/components/WritingCollection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/writing/", {
  title: "Writing",
  description: "Find Darren Dang’s books, excerpts, letters, ideas, and papers on leadership, judgment, technology, family, and what we pass forward.",
});

export default function WritingPage() {
  return <WritingCollection path="/writing/" title="Writing" introduction="Find a letter, an idea for your team, or a passage from a book. Search by what interests you, or choose a format." />;
}
