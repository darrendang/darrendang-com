import type { MetadataRoute } from "next";
import { readingPaths } from "@/content/reading-paths";
import { writingWorks } from "@/content/writing";
import { themePagePath, writingThemes } from "@/content/writing-themes";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about/",
    "/books/",
    "/writing/",
    "/explore/",
    "/letters/",
    "/papers/",
    "/ideas/",
    "/speaking/",
    "/buy/",
    "/the-way/",
    "/use-the-way/",
    "/the-way/constitution/",
    "/the-way/music/",
    "/your-way/",
    "/genome/",
    "/dots/",
    "/the-way-in-motion/",
    "/connect/",
    "/independence/",
    "/privacy/",
    "/accessibility/",
    ...readingPaths.map((path) => `/reading-paths/${path.slug}/`),
    ...writingThemes.map((theme) => themePagePath(theme.id)),
    ...writingWorks.map((work) => work.href),
  ];
  return routes.map((path) => ({ url: new URL(path, siteUrl).href }));
}
