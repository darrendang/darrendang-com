import { CollectionGuide } from "@/components/CollectionGuide";
import { WritingCollection } from "@/components/WritingCollection";
import { letterGuide } from "@/content/collection-guides";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/WritingCollection.module.css";

const path = "/letters/";
const title = "Letters from Darren";
const description = "Read Darren Dang’s family letters on growing up, becoming a parent, and choosing what to pass on. Hear the songs that accompany his letters to his parents.";

export const metadata = pageMetadata(path, { title: "Letters from Darren on Family and What We Pass On", description });

export default function LettersPage() {
  return (
    <WritingCollection
      path={path}
      title={title}
      description={description}
      introduction="Some of these letters were written to my parents after they died. Others are for my children. I have returned to them over the years and found things I did not understand when I first put them on paper."
      format="Letter"
      takeaway="The stories a family passes down can help each generation decide what to keep and what to change."
      themeHref="/writing/#family-and-legacy"
      themeLabel="Follow the family and legacy map"
    >
      <CollectionGuide
        id="reading-guide"
        question="Three letters across two generations"
        steps={letterGuide}
      />
      <p className={styles.companion}>
        The individual letters to Darren’s parents carry these memories into music. Hear the{" "}
        <a href="/letters/bo-oi/#songs-for-bo">songs for his father</a> and the{" "}
        <a href="/letters/me-oi/#songs-for-me">songs for his mother</a> in Vietnamese and English.
      </p>
    </WritingCollection>
  );
}
