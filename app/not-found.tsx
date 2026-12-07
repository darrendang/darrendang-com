import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";

export default function NotFound() {
  return (
    <InteriorPage eyebrow="404" title="Page not found">
      <p className="lead">Browse the writing or return to the home page.</p>
      <div className="actions">
        <Link className="button button-dark" href="/writing/">Browse the writing</Link>
        <Link className="text-link" href="/">Return home</Link>
      </div>
    </InteriorPage>
  );
}
