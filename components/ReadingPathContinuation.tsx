"use client";

import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";

export function ReadingPathContinuation({ choices, children }: {
  choices: { slug: string; panel: ReactNode }[];
  children: ReactNode;
}) {
  const slug = useSearchParams().get("path");
  return choices.find((choice) => choice.slug === slug)?.panel ?? children;
}
