import type { ReactNode } from "react";
import styles from "./LetterExtras.module.css";

export function LetterJumpLinks({ items }: { items: { href: string; label: string }[] }) {
  return (
    <nav className={styles.jumps} aria-label="On this letter" data-letter-jumps="">
      {items.map(item => <a className="text-link" key={item.href} href={item.href}>{item.label}</a>)}
    </nav>
  );
}

export function LetterContext({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className={styles.context} data-letter-context="">
      <summary>{label}</summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
