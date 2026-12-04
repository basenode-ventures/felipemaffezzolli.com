import { trajectory } from "@/lib/site";
import styles from "./trajectory.module.css";

export function Trajectory() {
  return (
    <ol className={styles.path}>
      {trajectory.map((step) => (
        <li key={step.label} className={styles.node}>
          <span className={styles.label}>{step.label}</span>
          {step.detail ? (
            <span className={styles.detail}>{step.detail}</span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
