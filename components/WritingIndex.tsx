"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { publicationDateLabel, writingFormats, type WritingFormat, type WritingWork } from "@/content/writing";
import styles from "./Discovery.module.css";

const changeEvent = "writing-filter-change";
const visibleCount = 10;
// Keep the small dedicated letter/paper title indexes directly browsable as they grow.
const directTitleLimit = 12;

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

function setFilters(values: Record<string, string>, catalogView: boolean) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (catalogView) url.hash = "catalog";
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(changeEvent));
}

function searchable(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}

function WritingList({ works, nested = false }: { works: WritingWork[]; nested?: boolean }) {
  const Heading = nested ? "h3" : "h2";
  return (
    <ul className={styles.list}>
      {works.map((work) => (
        <li key={work.href}>
          <div className={styles.itemLabel}>{work.format}{work.detail && <><span aria-hidden="true"> / </span>{work.detail}</>}</div>
          <Heading><Link href={work.href}>{work.title}</Link></Heading>
          <p>{work.summary}</p>
          {(work.publishedOn || work.readingMinutes) && <div className={styles.itemLabel}>{work.publishedOn && <time dateTime={work.publishedOn}>{publicationDateLabel(work.publishedOn)}</time>}{work.publishedOn && work.readingMinutes && <span aria-hidden="true"> · </span>}{work.readingMinutes && <span>About {work.readingMinutes} min read</span>}</div>}
        </li>
      ))}
    </ul>
  );
}

type CatalogWork = WritingWork & { themes?: string };

export function WritingIndex({ works, format, compact = false }: { works: CatalogWork[]; format?: WritingFormat; compact?: boolean }) {
  useEffect(() => {
    // Older shared search URLs predate the theme map and have no fragment.
    if (!compact || window.location.hash) return;
    const query = new URLSearchParams(window.location.search);
    if (query.get("q") || query.get("format") || query.get("sort")) {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "instant" });
    }
  }, [compact]);
  const search = useSyncExternalStore(subscribe, browserQuery, serverQuery);
  const params = new URLSearchParams(search);
  const query = params.get("q") ?? "";
  const newest = params.get("sort") === "newest";
  const requestedFormat = writingFormats.find((item) => item.toLowerCase() === params.get("format")?.toLowerCase());
  const selectedFormat = format ?? requestedFormat ?? "";
  const terms = searchable(query.trim()).split(/\s+/).filter(Boolean);
  const matches = works.filter((work) => {
    if (selectedFormat && work.format !== selectedFormat) return false;
    const text = searchable([work.title, work.detail, work.format, work.summary, work.takeaway, work.themes].join(" "));
    const words = text.split(/[^a-z0-9]+/);
    return terms.every((term) => term.length < 3 ? words.includes(term) : text.includes(term));
  });
  const hasFilters = Boolean(query || (!format && requestedFormat) || newest);
  // Keep a title index alphabetical, but retain editorial order when filtering by format.
  if (newest) matches.sort((a, b) => (b.publishedOn ?? "").localeCompare(a.publishedOn ?? "") || a.title.localeCompare(b.title, "en"));
  else if (!selectedFormat || (compact && !hasFilters)) matches.sort((a, b) => a.title.localeCompare(b.title, "en"));
  const remaining = matches.slice(visibleCount);

  const smallCollection = compact && Boolean(format) && works.length <= directTitleLimit;
  const titles = (
    <ul className={styles.titleIndex}>
        {matches.map((work) => (
          <li key={work.href}><Link href={work.href}>{work.title}</Link>{!format && <> <span>{work.format}</span></>}{work.publishedOn && <> <span><time dateTime={work.publishedOn}>{publicationDateLabel(work.publishedOn)}</time></span></>}{work.readingMinutes && <> <span> · About {work.readingMinutes} min</span></>}</li>
        ))}
      </ul>
  );
  const results = compact && !hasFilters ? (smallCollection ? titles : (
    <details className={styles.more}>
      <summary>Browse all {matches.length} {format ? `${format.toLowerCase()}s` : "works"} by title</summary>
      {titles}
    </details>
  )) : (
    <>
      <div className={styles.resultsBar}>
        <span role="status" aria-live="polite">{matches.length} {matches.length === 1 ? "work" : "works"}</span>
        {hasFilters && <button type="button" onClick={() => setFilters({ q: "", format: "", sort: "" }, compact)}>Clear filters</button>}
      </div>
      {matches.length === 0
        ? <p className={styles.empty}>No titles match. Try a shorter search or clear the filters.</p>
        : <WritingList works={matches.slice(0, visibleCount)} nested={compact} />}
      {remaining.length > 0 && <details key={search} className={styles.more}>
        <summary>More writing ({remaining.length})</summary>
        <WritingList works={remaining} nested={compact} />
      </details>}
    </>
  );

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
          <input id="search" name="q" type="search" value={query} placeholder="Title, subject, or keyword" onChange={(event) => setFilters({ q: event.target.value }, compact)} />
        </label>
        {!format && <label className={styles.formatLabel} htmlFor="format">
          Format
          <select id="format" name="format" value={selectedFormat} onChange={(event) => setFilters({ format: event.target.value }, compact)}>
            <option value="">All formats</option>
            {writingFormats.map((option) => <option key={option} value={option}>{option === "Excerpt" ? "Book excerpts" : `${option}s`}</option>)}
          </select>
        </label>}
        <label className={styles.formatLabel} htmlFor="sort">
          Sort by
          <select id="sort" name="sort" value={newest ? "newest" : ""} onChange={(event) => setFilters({ sort: event.target.value }, compact)}>
            <option value="">Default order</option>
            <option value="newest">Newest dated works first</option>
          </select>
        </label>
      </form>
      {newest && <p className={styles.itemLabel}>Works with known publication dates appear first. Undated works remain available below.</p>}
      <noscript><p>{compact && !smallCollection ? "Open the title index below and use your browser’s Find command to search it." : "Use your browser’s Find command to search these titles."}</p></noscript>
      {results}
    </>
  );
}
