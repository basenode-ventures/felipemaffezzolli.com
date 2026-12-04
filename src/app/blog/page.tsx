import type { Metadata } from "next";
import Image from "next/image";
import { photos } from "@/lib/photos";
import { contactLinks } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Blog",
  description: "Textos diários de Felipe Maffezzolli sobre empresas, tecnologia e IA. Em breve.",
  alternates: { canonical: "/blog" },
};

const follow = contactLinks.filter((link) => ["LinkedIn", "X", "Instagram"].includes(link.label));

/** Placeholder until the first Post ships. */
export default function BlogPage() {
  const { airport } = photos;

  return (
    <main className={styles.main}>
      <div className={styles.backdrop}>
        <Image
          src={airport.src}
          alt=""
          placeholder="blur"
          preload
          sizes="100vw"
          style={{ objectPosition: airport.focus }}
          className={styles.img}
        />
      </div>

      <div className={styles.content}>
        <p className={`mono ${styles.status}`}>
          <span className={styles.dot} aria-hidden="true" />
          Em preparação
        </p>
        <h1 className={styles.title}>Blog</h1>
        <p className={styles.lead}>
          Textos diários sobre empresas, tecnologia e IA. Ideias, opiniões e o que estou aprendendo
          pelo caminho.
        </p>
        <p className={`mono ${styles.terminal}`} aria-label="Primeiro post em breve">
          <span aria-hidden="true">
            <span className={styles.prompt}>&gt;</span>
            <span className={styles.typed}>publicar --primeiro-post</span>
            <span className={styles.cursor} />
          </span>
        </p>

        <div className={styles.follow}>
          <p className={`mono ${styles.followLabel}`}>Enquanto isso</p>
          <ul className={styles.links}>
            {follow.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="arrow-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
