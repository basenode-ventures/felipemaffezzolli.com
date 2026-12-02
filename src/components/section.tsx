import { useId } from "react";
import styles from "./section.module.css";

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

export function Section({ title, children }: SectionProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={styles.section}>
      <h2 id={id} className={styles.label}>
        {title}
      </h2>
      {children}
    </section>
  );
}
