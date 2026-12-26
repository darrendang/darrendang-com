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
      introduction="Some of these letters were written to my parents after they died. Others are for the people I love. I have returned to them over the years and found things I did not understand when I first put them on paper."
      format="Letter"
      takeaway="The stories a family passes down can help each generation decide what to keep and what to change."
      themeHref="/writing/#family-and-legacy"
      themeLabel="More on family and legacy"
    >
      <CollectionGuide
        id="reading-guide"
        question="Three letters across two generations"
        steps={letterGuide}
      />
      <p className={styles.companion}>
        Some letters have music of their own. Listen to the{" "}
        <a href="/letters/bo-oi/#songs-for-bo">songs for my father</a>, the{" "}
        <a href="/letters/me-oi/#songs-for-me">songs for my mother</a>, or explore{" "}
        <a href="/the-way/music/#nathans-song">The Way You See</a> or{" "}
        <a href="/the-way/music/#zacharys-song">Phi Tâm</a>, or{" "}
        <a href="/letters/to-madison-the-light-you-bring/#madisons-song">The Light You Bring</a>.
      </p>
    </WritingCollection>
  );
}
