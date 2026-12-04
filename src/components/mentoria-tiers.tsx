import { mentoriaTiers } from "@/lib/mentoria";
import { AplicacaoDialog } from "./aplicacao-dialog";
import styles from "./mentoria-tiers.module.css";

/** Full offer with prices. Lives only on /mentoria. */
const formatos = mentoriaTiers.map((t) => t.name);

export function MentoriaTiers() {
  return (
    <ol className={styles.list}>
      {mentoriaTiers.map((tier, i) => (
        <li key={tier.name} className={`reveal ${styles.tier}`}>
          <p className={`mono ${styles.index}`} aria-hidden="true">
            Formato {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className={styles.name}>{tier.name}</h3>
          <p className={`mono ${styles.price}`}>a partir de {tier.price}</p>
          <ul className={styles.items}>
            {tier.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <AplicacaoDialog formato={tier.name} formatos={formatos} />
        </li>
      ))}
    </ol>
  );
}
