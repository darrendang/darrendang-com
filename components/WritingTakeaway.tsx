import Link from "next/link";
import { writingWorks } from "@/content/writing";
import { themesForWork } from "@/content/writing-themes";
import styles from "./WritingTakeaway.module.css";

export function WritingTakeaway({ path }: { path: string }) {
  const themes = themesForWork(path);
  if (!themes.length) return null;

  // Public excerpts already carry their own closing lines in BookExcerptPage.
  const takeaway = writingWorks.find((work) => work.href === path)?.takeaway;
  return (
    <aside className={styles.note} aria-label="Connections in the writing" data-writing-close="">
      {takeaway && <p className={styles.thought}>{takeaway}</p>}
      <div className={styles.trails}>
        <span>{themes.length === 1 ? "Follow this theme" : "Follow these themes"}</span>
        <ul>
          {themes.map((theme) => (
            <li key={theme.id}><Link href={`/writing/#${theme.id}`}>{theme.title}</Link></li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
