import { ventures } from "@/lib/site";
import styles from "./ventures.module.css";

export function Ventures() {
  const live = ventures.filter((venture) => !venture.todo);

  return (
    <section className={styles.section} aria-labelledby="ventures-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>Empresas</p>
        <h2 id="ventures-title" className={styles.title}>
          O que construo
        </h2>
      </header>
      <ul className={styles.list}>
        {live.map((venture) => (
          <li key={venture.name} className={styles.item}>
            {venture.href ? (
              <a
                href={venture.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {venture.name}
              </a>
            ) : (
              <span>{venture.name}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
