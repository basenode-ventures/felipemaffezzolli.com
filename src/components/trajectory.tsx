import { trajectory } from "@/lib/site";
import styles from "./trajectory.module.css";

export function Trajectory() {
  return (
    <section className={styles.section} aria-labelledby="trajectory-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>Percurso</p>
        <h2 id="trajectory-title" className={styles.title}>
          <span className={styles.titleLead}>Órbita</span>
        </h2>
        <p className={styles.lead}>
          Quatro estágios. Uma direção: construir.
        </p>
      </div>

      <ol className={styles.orbit}>
        {trajectory.map((step, index) => (
          <li key={step.label} className={styles.node}>
            <span className={styles.marker} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className={styles.text}>
              <span className={styles.label}>{step.label}</span>
              {step.detail ? (
                <span className={styles.detail}>{step.detail}</span>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
