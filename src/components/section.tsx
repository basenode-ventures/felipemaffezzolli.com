import { useId } from "react";
import styles from "./section.module.css";

type SectionProps = {
  title: string;
  /** Position in the page's sequence, shown as a quiet marker. */
  index?: string;
  /** In-page anchor, e.g. "manifesto". */
  id?: string;
  /** Body spans the full grid instead of starting at column 4. */
  wide?: boolean;
  children: React.ReactNode;
};

export function Section({ title, index, id, wide, children }: SectionProps) {
  const headingId = useId();
  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <header className={`reveal ${styles.header}`}>
        {index ? (
          <span className={`mono ${styles.index}`} aria-hidden="true">
            ({index})
          </span>
        ) : null}
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
      </header>
      <div className={`${styles.body} ${wide ? styles.wide : ""}`}>{children}</div>
    </section>
  );
}
