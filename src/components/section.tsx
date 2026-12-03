import { useId } from "react";
import styles from "./section.module.css";

type SectionProps = {
  title: string;
  /** Position in the page's sequence, shown as a quiet marker. */
  index?: string;
  children: React.ReactNode;
};

export function Section({ title, index, children }: SectionProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={styles.section}>
      <header className={styles.header}>
        {index ? (
          <span className={styles.index} aria-hidden="true">
            {index}
          </span>
        ) : null}
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
      </header>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
