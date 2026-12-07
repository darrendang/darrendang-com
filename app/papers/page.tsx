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
      introduction="The Way Papers follow AI into a working organization. A leader gives a tool permission to act. Someone else receives the work. What changes for the people doing the job and the people they serve?"
      format="Paper"
      takeaway="The value of AI shows up in the decisions people can make and the service someone actually receives."
      themeHref="/writing/#leadership-and-people"
      themeLabel="Follow the leadership and people map"
    >
      <CollectionGuide
        id="reading-guide"
        question="What happens after a team gives AI a job?"
        steps={paperGuide}
      />
      <details className={styles.essays}>
        <summary>Continue with two short essays on judgment and leadership</summary>
        <CollectionGuide
          question="What do people need from their leader as the work changes?"
          steps={foundationEssays}
        />
      </details>
      <section className={styles.related} aria-labelledby="pension-boards">
        <h2 id="pension-boards">{appliedPaper.label}</h2>
        <a href={appliedPaper.href}>{appliedPaper.title}</a>
        <p>{appliedPaper.connection}</p>
      </section>
    </WritingCollection>
  );
}
