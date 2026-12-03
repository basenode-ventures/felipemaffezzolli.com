import { scaleStats } from "@/lib/site";
import styles from "./scale-strip.module.css";

export function ScaleStrip() {
  return (
    <section className={styles.section} aria-label="Escala">
      <ul className={styles.list}>
        {scaleStats.map((stat) => (
          <li key={stat.value + stat.label} className={styles.item}>
            <p className={styles.value}>{stat.value}</p>
            <p className={styles.label}>{stat.label}</p>
            {stat.note ? <p className={styles.note}>{stat.note}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
