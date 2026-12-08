import { CollectionGuide } from "@/components/CollectionGuide";
import { WritingCollection } from "@/components/WritingCollection";
import { appliedPaper, foundationEssays, paperGuide } from "@/content/collection-guides";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/WritingCollection.module.css";

const path = "/papers/";
const title = "Papers";
const description = "Read Darren Dang’s papers on AI delegation, human judgment, and what leaders can do with the time their teams save, including an applied paper for public pension boards.";

export const metadata = pageMetadata(path, { title: "Papers on AI, Leadership and Human Judgment", description });

export default function PapersPage() {
  return (
    <WritingCollection
      path={path}
      title={title}
      description={description}
      introduction="These five papers examine a shared problem: how can institutions use AI to improve public service without weakening the judgment of the people responsible for it? Follow the work from permission to act, through the handoff and the time saved, to the decisions people make and how leaders help them through change."
      format="Paper"
      takeaway="The value of AI shows up in the decisions people can make and the service someone actually receives."
      themeHref="/writing/#leadership-and-people"
      themeLabel="Follow the leadership and people map"
    >
      <CollectionGuide
        id="reading-guide"
        question="Five questions for responsible AI adoption"
        steps={[...paperGuide, ...foundationEssays]}
      />
      <section className={styles.related} aria-labelledby="pension-boards">
        <h2 id="pension-boards">{appliedPaper.label}</h2>
        <a href={appliedPaper.href}>{appliedPaper.title}</a>
        <p>{appliedPaper.connection}</p>
      </section>
    </WritingCollection>
  );
}
