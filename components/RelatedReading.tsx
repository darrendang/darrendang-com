import Link from "next/link";
import styles from "./RelatedReading.module.css";

type RelatedWork = { title: string; href: string; copy?: string };

export function RelatedReading({ works }: { works: RelatedWork[] }) {
  return (
    <details className={styles.reading}>
      <summary>More related reading</summary>
      <ul>
        {works.map(({ title, href, copy }) => (
          <li key={href}>
            <Link href={href}>{title}</Link>
            {copy && <p>{copy}</p>}
          </li>
        ))}
      </ul>
    </details>
  );
}
