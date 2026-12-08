import Link from "next/link";
import { RelatedReading } from "./RelatedReading";
import { InteriorPage } from "@/components/InteriorPage";

type LinkItem = { title: string; href: string; copy?: string };
type IdeaDetailPageProps = {
  path: string;
  eyebrow: string;
  title: string;
  opening: string;
  paragraphs: string[];
  quote?: string;
  example: LinkItem;
  connections: LinkItem[];
};

// A short editorial reading, not a second framework or a lesson plan.
export function IdeaDetailPage({ path, eyebrow, title, opening, paragraphs, quote, example, connections }: IdeaDetailPageProps) {
  return (
    <InteriorPage path={path} eyebrow={eyebrow} title={title}>
      <article data-idea-reading="">
        <p className="lead">{opening}</p>
        {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {quote && <blockquote className="book-quote">{quote}</blockquote>}
        <p><Link className="text-link" href={example.href} data-idea-source="">{example.title}</Link></p>
      </article>
      <RelatedReading sourcePath={path} works={connections.filter(work => work.href !== example.href)} />
    </InteriorPage>
  );
}
