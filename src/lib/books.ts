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
};

const book = (title: string, author: string, note: string): Book => ({
  title,
  author,
  note,
  status: "lido",
  href: amazonSearch(`${title} ${author} livro`),
});

export const books: Book[] = [
  book("Elon Musk", "Walter Isaacson", "Uma biografia sobre engenharia, risco e ritmo."),
  book("De Zero a Um", "Peter Thiel", "Sobre construir o que ainda não existe."),
  book("Princípios", "Ray Dalio", "Decidir com método, e escrever o método."),
  book("Sapiens", "Yuval Noah Harari", "Uma visão longa de como chegamos aqui."),
  book("O Almanaque de Naval Ravikant", "Eric Jorgenson", "Riqueza e felicidade, em frases curtas."),
  book("Paixão por Vencer", "Jack Welch", "Gestão sem rodeios."),
  book("A Startup Enxuta", "Eric Ries", "Testar antes de construir demais."),
  book("Sonho Grande", "Cristiane Correa", "Cultura e meritocracia, numa história brasileira."),
];
