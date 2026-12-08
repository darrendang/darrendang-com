import Link from "next/link";
import { writingConnectionFor } from "@/content/writing-connections";
import styles from "./RelatedReading.module.css";

type RelatedWork = { title: string; href: string; copy?: string };

export function RelatedReading({ works, sourcePath }: { works: RelatedWork[]; sourcePath: string }) {
  // The primary connection is already presented in the shared closing.
  // Preserve other references, without offering the same destination twice.
  const primary = writingConnectionFor(sourcePath)?.work.href;
  const seen = new Set([sourcePath, primary]);
  const further = works.filter(({ href }) => {
    if (seen.has(href)) return false;
    seen.add(href);
    return true;
  });
  if (!further.length) return null;
  return (
    <details className={styles.reading} data-further-reading="">
      <summary>More related reading</summary>
      <ul>
        {further.map(({ title, href, copy }) => (
          <li key={href}>
            <Link href={href}>{title}</Link>
            {copy && <p>{copy}</p>}
          </li>
        ))}
      </ul>
    </details>
  );
}
