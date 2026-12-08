import type { ReactNode } from "react";

type IconName = "shield" | "sync" | "growth" | "judgment" | "anchor" | "institution" | "family" | "book" | "network" | "compass" | "people" | "technology" | "letter" | "paper" | "idea";
const marks: Record<IconName, ReactNode> = {
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m8 12 3 3 5-6"/></>,
  sync: <><path d="M20 8a8 8 0 0 0-14-3L3 8m0-5v5h5M4 16a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/></>,
  growth: <><path d="M12 22V12m0 3C4 15 3 10 3 5c6 0 9 3 9 10Zm0-3c0-6 3-9 9-9 0 6-3 9-9 9Z"/></>,
  judgment: <><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5M8 11l2 2 4-4"/></>,
  anchor: <><circle cx="12" cy="5" r="3"/><path d="M12 8v13M8 11h8M3 15a9 6 0 0 0 18 0M3 15l-1 4m19-4 1 4"/></>,
  institution: <><path d="m3 9 9-6 9 6H3Zm1 11h16M6 10v8m6-8v8m6-8v8"/></>,
  family: <><path d="M12 21 3.8 12.8a5 5 0 0 1 7-7L12 7l1.2-1.2a5 5 0 0 1 7 7Z"/></>,
  book: <><path d="M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v15"/></>,
  network: <><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="m11 7-5 9m7-9 5 9M8 18h8"/></>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/></>,
  people: <><circle cx="9" cy="7" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2m0-16a3 3 0 0 1 0 6m2 4a6 6 0 0 1 4 6"/></>,
  technology: <><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/></>,
  letter: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></>,
  paper: <><path d="M5 3h9l5 5v13H5Z M14 3v5h5M8 12h8m-8 4h8"/></>,
  idea: <><path d="M9 18h6m-5 3h4M8 15a6 6 0 1 1 8 0l-1 2H9Z"/></>,
};

const paperIcons: Record<string, IconName> = {
  "/papers/building-agency-before-agents/": "shield",
  "/papers/staying-in-sync/": "sync",
  "/papers/building-human-capacity/": "growth",
  "/papers/critical-thinking-is-king/": "judgment",
  "/papers/leadership-as-an-anchor-amid-change/": "anchor",
  "/papers/from-ai-experiments-to-institutional-capability/": "institution",
};
const themeIcons: Record<string, IconName> = {
  "family-and-legacy": "family", "wisdom-and-learning": "book",
  "connection-and-creation": "network", "judgment-and-agency": "compass",
  "leadership-and-people": "people", "technology-and-institutions": "technology",
};

export function EditorialIcon({ name, className }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" focusable="false" className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{marks[name]}</svg>;
}

export function WorkIcon({ href, className }: { href: string; className?: string }) {
  const name = paperIcons[href] ?? (href.startsWith("/letters/") ? "letter" : href.startsWith("/ideas/") ? "idea" : href.startsWith("/papers/") ? "paper" : "book");
  return <EditorialIcon name={name} className={className} />;
}

export function ThemeIcon({ theme, className }: { theme: string; className?: string }) {
  return <EditorialIcon name={themeIcons[theme] ?? "compass"} className={className} />;
}
