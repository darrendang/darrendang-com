import Image from "next/image";
import Link from "next/link";
import { InteriorPage } from "@/components/InteriorPage";
import { purchasableBooks } from "@/content/bookstore";
import { books } from "@/content/seed";
import { pageMetadata } from "@/lib/seo";
import styles from "./shelf.module.css";

export const metadata = pageMetadata("/books/", {
  title: "Books",
  description: "Browse Darren Dang’s books, read an excerpt, and find available editions. The series begins with For Those Who Come After Us.",
});

export default function Books() {
  const offers = new Map(purchasableBooks().map((book) => [book.href, book]));

  return (
    <InteriorPage path="/books/" eyebrow="Books" title="Books" wide>
      <div className={styles.introduction}>
        <p>I wrote the first book for my children. The ones that followed grew from questions about who can teach us and what to do with what we learn.</p>
        <Link className="text-link" href="/books/for-those-who-come-after-us/prologue/">Read the first book’s prologue</Link>
      </div>
      <ol className={styles.shelf}>
        {books.map((book, index) => {
          const offer = offers.get(book.href);
          return (
            <li key={book.href} className={styles.book}>
              <div className={styles.cover}>
                <Image src={book.cover} width={book.width} height={book.height} alt={book.alt} sizes="(max-width: 520px) 30vw, 144px" />
              </div>
              <div className={styles.details}>
                <p className={styles.position}>Book {index + 1} <span>·</span> {book.statusLabel}</p>
                <h2><Link href={book.href}>{book.title}</Link></h2>
                <p>{book.summary}</p>
                <div className={styles.links}>
                  <Link className="text-link" href={book.href} aria-label={`Explore the book: ${book.title}`}>Explore the book</Link>
                  {offer && <Link href={`/buy/?book=${offer.id}`} aria-label={`Buy available editions of ${book.title}`}>Buy available editions</Link>}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </InteriorPage>
  );
}
