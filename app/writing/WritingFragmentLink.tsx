"use client";

import type { MouseEvent, ReactNode } from "react";

function keepPageState(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
  const hash = event.currentTarget.hash;
  const pageState = window.history.state;
  if (!pageState || window.location.hash === hash) return;

  // Native fragment navigation sets :target, moves focus, and keeps one Back
  // entry. Restore the opaque route state before the next link can activate.
  event.preventDefault();
  window.location.hash = hash;
  window.history.replaceState(pageState, "", window.location.href);
}

export function WritingFragmentLink({ href, className, children }: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return <a href={href} className={className} onClick={keepPageState}>{children}</a>;
}
