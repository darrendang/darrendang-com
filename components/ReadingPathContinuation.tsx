"use client";

import { useSyncExternalStore, type ReactNode } from "react";

// The path parameter is reader-selected state in the actual address bar.
// A static export must not depend on an App Router prefetch's search state.
function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener("pageshow", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("pageshow", notify);
  };
}

function browserPath() {
  return new URLSearchParams(window.location.search).get("path") ?? "";
}

const serverPath = () => "";

export function ReadingPathContinuation({ choices, children }: {
  choices: { slug: string; panel: ReactNode }[];
  children: ReactNode;
}) {
  const slug = useSyncExternalStore(subscribe, browserPath, serverPath);
  return choices.find((choice) => choice.slug === slug)?.panel ?? children;
}
