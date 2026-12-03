import {
  basenodeLink,
  manifestoPrinciples,
  principleIndex,
} from "@/lib/site";
import styles from "./manifesto.module.css";

export function Manifesto() {
  return (
    <section className={styles.section} aria-labelledby="manifesto-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>Manifesto</p>
        <h2 id="manifesto-title" className={styles.title}>
          <span className={styles.titleLead}>Como eu</span>{" "}
          <span className={styles.titleRest}>penso</span>
        </h2>
        <p className={styles.lead}>
          O núcleo deste site. Princípios que guiam o que construo, incluindo a{" "}
          <a
            href={basenodeLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            {basenodeLink.label}
          </a>
          .
        </p>
      </header>

      <ol className={styles.list}>
        {manifestoPrinciples.map((principle, index) => (
          <li key={principle.title} className={styles.item}>
            <article className={styles.card}>
              <p className={styles.index} aria-hidden="true">
                {principleIndex(index)}
              </p>
              <h3 className={styles.heading}>{principle.title}</h3>
              <p className={styles.body}>{principle.body}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
