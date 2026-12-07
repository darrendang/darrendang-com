import Image from "next/image";
import Link from "next/link";
import { CollectionStructuredData, CollectionTakeaway } from "@/components/CollectionGuide";
import { InteriorPage } from "@/components/InteriorPage";
import { purchasableBooks } from "@/content/bookstore";
import { books } from "@/content/seed";
import { pageMetadata } from "@/lib/seo";
import styles from "./shelf.module.css";

const path = "/books/";
const title = "Books";
const description = "Explore Darren Dang’s books through the questions that connect them, from what a parent hopes to pass on to what the next generation will choose for itself.";

export const metadata = pageMetadata(path, { title: "Books on Family, Learning and What We Pass On", description });

export default function Books() {
  const offers = new Map(purchasableBooks().map((book) => [book.href, book]));

  return (
    <InteriorPage path={path} eyebrow="Books" title={title} wide>
      <div className={styles.introduction}>
        <p>I wrote the first book for my children. The ones that followed grew from questions about who can teach us and what to do with what we learn.</p>
        <Link className="text-link" href="/books/for-those-who-come-after-us/prologue/">Read the first book’s prologue</Link>
      </div>

      <section id="book-journey" aria-labelledby="shelf-heading" data-collection-guide="">
        <h2 className={styles.heading} id="shelf-heading">Which question would you start with?</h2>
        <p className={styles.invitation}>Follow the books in order, or open the one that speaks to a choice in front of you.</p>
        <ol className={styles.shelf} role="list">
          {books.map((book, index) => {
            const offer = offers.get(book.href);
            return (
              <li key={book.href} className={styles.book}>
                <p className={styles.position}>Book {index + 1} <span aria-hidden="true">·</span> {book.movement.toLowerCase()}</p>
                <div className={styles.cover}>
                  <Image src={book.cover} width={book.width} height={book.height} alt={book.alt} sizes="(max-width: 540px) 20vw, 132px" />
                </div>
                <div className={styles.details}>
                  <h3><Link href={book.href}>{book.title}</Link></h3>
                  <p className={styles.question}>{book.question}</p>
                  <p className={styles.bridge}>{book.takeaway}</p>
                  <p className={styles.status}>{book.statusLabel}</p>
                  {offer && <Link className={styles.purchase} href={`/buy/?book=${offer.id}`} aria-label={`Buy available editions of ${book.title}`}>Buy available editions</Link>}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <CollectionTakeaway href="/writing/#family-and-legacy" linkLabel="Follow family and legacy through the writing">
        The choices a father made can give his children a place to start when their own lives ask something different of them.
      </CollectionTakeaway>
      <CollectionStructuredData path={path} title={title} description={description} works={books} />
    </InteriorPage>
  );
}
