"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import styles from "./SiteChrome.module.css";

const sections = [
  { label: "Books", href: "/books/" },
  { label: "Writing", href: "/writing/" },
  { label: "The Way", href: "/the-way/" },
  { label: "Speaking", href: "/speaking/" },
  { label: "About", href: "/about/" },
];

export function SiteNavigation() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);
  const current = pathname.replace(/\/+$/, "") + "/";

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  const links = sections.map(({ href, label }) => {
    const readingWriting = href === "/writing/" && ["/letters/", "/papers/", "/ideas/"].some((prefix) => current.startsWith(prefix));
    const currentSection = current.startsWith(href) || readingWriting || (href === "/books/" && current.startsWith("/the-way-forward/"));
    return (
      <Link href={href} key={href} aria-current={current === href ? "page" : currentSection ? "location" : undefined} onClick={closeMenu}>
        {label}
      </Link>
    );
  });

  return (
    <nav className={styles.navigation} aria-label="Primary">
      <div className={styles.desktopLinks}>{links}</div>
      <Link href="/writing/#search" className={styles.search} aria-label="Search the writing library" onClick={closeMenu}>
        <span aria-hidden="true" />
      </Link>
      <details className={styles.mobileMenu} ref={menu} onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          closeMenu();
          toggle.current?.focus();
        }
      }}>
        <summary ref={toggle}>Menu <span className={styles.menuIcon} aria-hidden="true" /></summary>
        <div className={styles.menuList}>{links}</div>
      </details>
    </nav>
  );
}
