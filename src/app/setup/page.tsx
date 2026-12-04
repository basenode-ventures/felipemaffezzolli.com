import type { Metadata } from "next";
import { PageFrame } from "@/components/page-frame";
import { Section } from "@/components/section";
import { photos } from "@/lib/photos";
import { setup } from "@/lib/setup";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Setup",
  description: "O que Felipe Maffezzolli usa para trabalhar, criar e viajar.",
  alternates: { canonical: "/setup" },
};

const linkLabel = (href: string) => (href.includes("amazon.com.br") ? "Ver na Amazon" : "Site oficial");

export default function SetupPage() {
  return (
    <PageFrame
      title="Setup"
      kicker="Ferramentas"
      lead="O que uso para trabalhar, criar e viajar."
      photo={photos.desk}
    >
      {setup.map((category, i) => (
        <Section key={category.title} index={String(i + 1).padStart(2, "0")} title={category.title}>
          <ul className={styles.list}>
            {category.items.map((item) => (
              <li key={item.name} className={styles.item}>
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element -- small static product shot
                  <img
                    className={`${styles.image} ${item.image.icon ? styles.icon : ""}`}
                    src={item.image.src}
                    width={item.image.width}
                    height={item.image.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className={styles.image} aria-hidden="true" />
                )}
                <p className={styles.text}>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.note}>{item.note}</span>
                </p>
                {item.href ? (
                  <a
                    className={`mono ${styles.buy}`}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${linkLabel(item.href)}: ${item.name}`}
                  >
                    {linkLabel(item.href)} ↗
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </PageFrame>
  );
}
