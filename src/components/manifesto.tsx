import { manifestoPrinciples } from "@/lib/site";
import styles from "./manifesto.module.css";

export function Manifesto() {
  return (
    <ol className={styles.list}>
      {manifestoPrinciples.map((principle) => (
        <li key={principle.title} className={styles.item}>
          <h3 className={styles.heading}>{principle.title}</h3>
          <p className={styles.body}>{principle.body}</p>
          {principle.formula ? (
            <p className={styles.formula}>{principle.formula}</p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
