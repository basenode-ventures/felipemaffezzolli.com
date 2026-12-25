import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { PageFrame } from "@/components/page-frame";
import { StructuredData } from "@/components/structured-data";
import { TrackedLink } from "@/components/tracked-link";
import { books } from "@/lib/books";
import { SITE } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata("/livros", "Livros", "Livros que Felipe Maffezzolli recomenda, com uma linha sobre cada um.");

const itemList = {
  "@type": "ItemList",
  name: "Livros recomendados por Felipe Maffezzolli",
  url: SITE.url + "/livros",
  itemListElement: books.map((book, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Book",
      name: book.title,
      author: { "@type": "Person", name: book.author },
      image: SITE.url + book.cover.src,
      description: book.note,
    },
  })),
};

export default function LivrosPage() {
  return (
    <PageFrame
      title="Livros"
      kicker={`${books.length} recomendações`}
      lead="O que li e recomendo. Anotações chegam aos poucos."
    >
      <StructuredData nodes={[itemList]} />
      <ol className={styles.grid}>
        {books.map((book) => (
          <li key={book.title} className={`reveal ${styles.book}`}>
            <div className={styles.cover}>
              <Image
                src={book.cover.src}
                width={book.cover.width}
                height={book.cover.height}
                alt={`Capa de ${book.title}, de ${book.author}`}
                sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw"
              />
            </div>
            <h2 className={styles.title}>{book.title}</h2>
            <p className={`mono ${styles.author}`}>
              {book.author}
              {book.status === "lendo" ? <span className={styles.reading}>Lendo agora</span> : null}
              {book.essential ? <span className={styles.essential}>Essencial</span> : null}
            </p>
            <p className={styles.note}>{book.note}</p>
            <TrackedLink
              className="arrow-link"
              href={book.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Comprar ${book.title}`}
              event="book_buy_click"
              properties={{ title: book.title, author: book.author, url: book.href }}
            >
              Comprar
            </TrackedLink>
          </li>
        ))}
      </ol>
    </PageFrame>
  );
}
