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
      introduction="I write about questions I keep encountering at work: how to make better decisions, develop people and use technology to improve the service we provide. Some of these are short reflections. Others take a longer look at how institutions can put an idea into practice."
      format="Paper"
      takeaway="The value of AI shows up in the decisions people can make and the service someone actually receives."
      themeHref="/writing/#leadership-and-people"
      themeLabel="More on leadership and people"
    >
      <nav className={styles.companion} aria-label="Choose a paper by length">
        <a href="#reading-guide">Longer papers</a> · <a href="#short-essays">Short essays</a> · <a href="#pension-boards">For public pension boards</a>
      </nav>
      <CollectionGuide
        id="reading-guide"
        question="Five readings on leadership and AI"
        steps={[...paperGuide, ...foundationEssays.map((essay, index) => index === 0 ? { ...essay, id: "short-essays" } : essay)]}
      />
      <section className={styles.related} aria-labelledby="pension-boards">
        <h2 id="pension-boards">{appliedPaper.label}</h2>
        <a href={appliedPaper.href}>{appliedPaper.title}</a>
        <p>{appliedPaper.connection}</p>
      </section>
    </WritingCollection>
  );
}
