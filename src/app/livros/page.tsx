import type { Metadata } from "next";
import { PageFrame } from "@/components/page-frame";
import { books } from "@/lib/books";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Livros",
  description: "Livros que Felipe Maffezzolli recomenda, com uma linha sobre cada um.",
  alternates: { canonical: "/livros" },
};

export default function LivrosPage() {
  return (
    <PageFrame
      title="Livros"
      kicker={`${books.length} recomendações`}
      lead="O que li e recomendo. Anotações chegam aos poucos."
    >
      <ol className={styles.grid}>
        {books.map((book, i) => (
          <li key={book.title} className={`reveal ${styles.book}`}>
            {/* Typographic cover: no borrowed artwork, one system for every title. */}
            <div className={styles.cover} aria-hidden="true">
              <span className={`mono ${styles.coverIndex}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.coverTitle}>{book.title}</span>
              <span className={`mono ${styles.coverAuthor}`}>{book.author}</span>
            </div>
            <h2 className={styles.title}>{book.title}</h2>
            <p className={`mono ${styles.author}`}>
              {book.author}
              {book.status === "lendo" ? <span className={styles.reading}>Lendo agora</span> : null}
              {book.essential ? <span className={styles.essential}>Essencial</span> : null}
            </p>
            <p className={styles.note}>{book.note}</p>
            <a
              className="arrow-link"
              href={book.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Comprar ${book.title}`}
            >
              Comprar
            </a>
          </li>
        ))}
      </ol>
    </PageFrame>
  );
}
