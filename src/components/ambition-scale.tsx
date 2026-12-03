import { ambitionScale } from "@/lib/site";
import styles from "./ambition-scale.module.css";

export function AmbitionScale() {
  return (
    <section className={styles.section} aria-labelledby="ambition-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>Escala</p>
        <h2 id="ambition-title" className={styles.title}>
          <span className={styles.titleLead}>Penso em</span>{" "}
          <span className={styles.titleRest}>escala civilizacional.</span>
        </h2>
        <p className={styles.lead}>
          Três níveis. O mesmo critério: quanto mais difícil o problema, melhor.
        </p>
      </header>

      <ol className={styles.list}>
        {ambitionScale.map((level) => (
          <li key={level.roman} className={styles.item}>
            <p className={styles.roman}>Tipo {level.roman}</p>
            <div className={styles.copy}>
              <h3 className={styles.heading}>{level.title}</h3>
              <p className={styles.body}>{level.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
