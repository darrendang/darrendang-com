"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import styles from "./Discovery.module.css";

type PathLinks = {
  slug: string;
  title: string;
  steps: { href: string; title: string }[];
  continueHref: string;
  continueLabel: string;
};

export function ReadingPathContinuation({ paths }: { paths: PathLinks[] }) {
  const pathname = usePathname().replace(/\/+$/, "") + "/";
  const params = useSearchParams();
  const path = paths.find((item) => item.slug === params.get("path"));
  if (!path) return null;
  const index = path.steps.findIndex((step) => step.href === pathname);
  if (index < 0) return null;
  const next = path.steps[index + 1];

  return (
    <nav className={styles.continuation} aria-label="Continue along this reading path">
      <div className={styles.inner}>
        <Link className={styles.backToPath} href={`/reading-paths/${path.slug}/`}>{path.title} reading path</Link>
        <p>{next ? "Read next" : "Keep reading"}</p>
        <Link className={styles.nextWork} href={next ? `${next.href}?path=${path.slug}` : path.continueHref}>
          {next ? next.title : path.continueLabel} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </nav>
  );
}
