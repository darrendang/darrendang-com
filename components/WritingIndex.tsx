"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { writingFormats, type WritingFormat, type WritingWork } from "@/content/writing";
import styles from "./Discovery.module.css";

const changeEvent = "writing-filter-change";
const visibleCount = 10;

function subscribe(handler: () => void) {
  window.addEventListener("popstate", handler);
  window.addEventListener(changeEvent, handler);
  return () => {
    window.removeEventListener("popstate", handler);
    window.removeEventListener(changeEvent, handler);
  };
}
const browserQuery = () => window.location.search;
const serverQuery = () => "";

function setFilters(values: Record<string, string>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(changeEvent));
}

function searchable(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}

function WritingList({ works }: { works: WritingWork[] }) {
  return (
    <ul className={styles.list}>
      {works.map((work) => (
        <li key={work.href}>
          <div className={styles.itemLabel}>{work.format}{work.detail && <><span aria-hidden="true"> / </span>{work.detail}</>}</div>
          <h2><Link href={work.href}>{work.title}</Link></h2>
          <p>{work.summary}</p>
        </li>
      ))}
    </ul>
  );
}

export function WritingIndex({ works, format }: { works: WritingWork[]; format?: WritingFormat }) {
  const search = useSyncExternalStore(subscribe, browserQuery, serverQuery);
  const params = new URLSearchParams(search);
  const query = params.get("q") ?? "";
  const requestedFormat = writingFormats.find((item) => item.toLowerCase() === params.get("format")?.toLowerCase());
  const selectedFormat = format ?? requestedFormat ?? "";
  const terms = searchable(query.trim()).split(/\s+/).filter(Boolean);
  const matches = works.filter((work) => {
    if (selectedFormat && work.format !== selectedFormat) return false;
    const text = searchable([work.title, work.detail, work.format, work.summary].join(" "));
    const words = text.split(/[^a-z0-9]+/);
    return terms.every((term) => term.length < 3 ? words.includes(term) : text.includes(term));
  });
  // Curated order for format collections. A mixed index is easier to scan alphabetically.
  if (!selectedFormat) matches.sort((a, b) => a.title.localeCompare(b.title, "en"));
  const remaining = matches.slice(visibleCount);
  const hasFilters = Boolean(query || (!format && requestedFormat));

  return (
    <>
      <form
        role="search"
        aria-label={format ? `Search the ${format.toLowerCase()} collection` : "Search the writing library"}
        className={styles.controls}
        onSubmit={(event) => event.preventDefault()}
      >
        <label className={styles.searchLabel} htmlFor="search">
          Search {format ? `${format.toLowerCase()}s` : "the library"}
          <input id="search" name="q" type="search" value={query} placeholder="Title, subject, or keyword" onChange={(event) => setFilters({ q: event.target.value })} />
        </label>
        {!format && <label className={styles.formatLabel} htmlFor="format">
          Format
          <select id="format" name="format" value={selectedFormat} onChange={(event) => setFilters({ format: event.target.value })}>
            <option value="">All formats</option>
            {writingFormats.map((option) => <option key={option} value={option}>{option === "Excerpt" ? "Book excerpts" : `${option}s`}</option>)}
          </select>
        </label>}
      </form>
      <noscript><p>Use your browser’s Find command to search these titles.</p></noscript>
      <div className={styles.resultsBar}>
        <span role="status" aria-live="polite">{matches.length} {matches.length === 1 ? "work" : "works"}</span>
        {hasFilters && <button type="button" onClick={() => setFilters({ q: "", format: "" })}>Clear filters</button>}
      </div>
      {matches.length === 0
        ? <p className={styles.empty}>No titles match. Try a shorter search or clear the filters.</p>
        : <WritingList works={matches.slice(0, visibleCount)} />}
      {remaining.length > 0 && <details key={search} className={styles.more}>
        <summary>More writing ({remaining.length})</summary>
        <WritingList works={remaining} />
      </details>}
    </>
  );
}
