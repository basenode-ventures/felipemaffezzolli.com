import { amazonSearch } from "./format";

export type Book = {
  title: string;
  author: string;
  note: string;
  /** "lendo" shows a live marker; finished books need no label. */
  status: "lido" | "lendo";
  /** The few that shaped how I work. */
  essential?: boolean;
  href: string;
  /** Cover in public/images/books, intrinsic size. */
  cover: { src: string; width: number; height: number };
};

const book = (title: string, author: string, note: string, cover: string, height: number): Book => ({
  title,
  author,
  note,
  status: "lido",
  href: amazonSearch(`${title} ${author} livro`),
  cover: { src: `/images/books/${cover}.webp`, width: 600, height },
});

export const books: Book[] = [
  book("Elon Musk", "Walter Isaacson", "Uma biografia sobre engenharia, risco e ritmo.", "elon-musk", 853),
  book("De Zero a Um", "Peter Thiel", "Sobre construir o que ainda não existe.", "de-zero-a-um", 862),
  book("Princípios", "Ray Dalio", "Decidir com método, e escrever o método.", "principios", 887),
  book("Sapiens", "Yuval Noah Harari", "Uma visão longa de como chegamos aqui.", "sapiens", 862),
  book("O Almanaque de Naval Ravikant", "Eric Jorgenson", "Riqueza e felicidade, em frases curtas.", "almanaque-naval-ravikant", 900),
  book("Paixão por Vencer", "Jack Welch", "Gestão sem rodeios.", "paixao-por-vencer", 891),
  book("A Startup Enxuta", "Eric Ries", "Testar antes de construir demais.", "a-startup-enxuta", 873),
  book("Sonho Grande", "Cristiane Correa", "Cultura e meritocracia, numa história brasileira.", "sonho-grande", 864),
];
