"use client";

import type { MouseEvent, ReactNode } from "react";

function keepPageState(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
  const hash = event.currentTarget.hash;
  const pageState = window.history.state;
  if (!pageState || window.location.hash === hash) return;

  // Let the browser set :target, focus and scroll. A native fragment adds an
  // empty history entry; carry the current route so Back can also restore it
  // after a reader leaves through a client-side link in the site navigation.
  window.addEventListener("hashchange", () => {
    if (window.location.hash === hash && window.history.state === null) {
      window.history.replaceState(pageState, "", window.location.href);
    }
  }, { once: true });
}

export function WritingFragmentLink({ href, className, children }: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return <a href={href} className={className} onClick={keepPageState}>{children}</a>;
}
