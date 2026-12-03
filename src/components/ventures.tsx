import { ventures } from "@/lib/site";
import styles from "./ventures.module.css";

export function Ventures() {
  return (
    <ul className={styles.list}>
      {ventures.map((venture) => (
        <li key={venture.name} className={styles.item}>
          <a
            href={venture.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            {venture.name}
          </a>
          <span className={styles.note}>{venture.note}</span>
        </li>
      ))}
    </ul>
  );
}
