import { WritingCollection } from "@/components/WritingCollection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/letters/", {
  title: "Letters from Darren",
  description: "Read Darren Dang’s letters on family, inheritance, and things he is still learning. Selected family letters include their companion songs.",
});

export default function LettersPage() {
  return <WritingCollection path="/letters/" title="Letters from Darren" introduction="These letters begin with something that happened. A word a parent used. A promise made in grief. A child who remembered the story differently." format="Letter" />;
}
