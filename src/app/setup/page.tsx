import type { Metadata } from "next";
import { PageFrame } from "@/components/page-frame";
import { Section } from "@/components/section";
import { setup } from "@/lib/setup";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Setup",
  description: "O que Felipe Maffezzolli usa para trabalhar, criar e viajar.",
  alternates: { canonical: "/setup" },
};

export default function SetupPage() {
  return (
    <PageFrame title="Setup" lead="O que uso para trabalhar, criar e viajar.">
      {setup.map((category) => (
        <Section key={category.title} title={category.title}>
          <ul className={styles.list}>
            {category.items.map((item) => (
              <li key={item.name} className={styles.item}>
                <p className={styles.text}>
                  <span className={styles.name}>{item.name}</span>
                  {" — "}
                  <span className={styles.note}>{item.note}</span>
                </p>
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element -- small static product shot
                  <img
                    className={styles.image}
                    src={item.image.src}
                    width={item.image.width}
                    height={item.image.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </PageFrame>
  );
}
