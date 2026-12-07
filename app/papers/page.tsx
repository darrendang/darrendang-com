import { WritingCollection } from "@/components/WritingCollection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/papers/", {
  title: "Papers",
  description: "Read The Way Papers and Darren Dang’s independent applied writing on leadership, judgment, AI, institutional capability, and public service.",
});

export default function PapersPage() {
  return <WritingCollection path="/papers/" title="Papers" introduction="The Way Papers explore questions about leading people, exercising judgment, and using technology well. Applied papers take those questions into a particular institution or field." format="Paper" />;
}
