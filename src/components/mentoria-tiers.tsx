import { mentoriaTiers } from "@/lib/mentoria";
import { AplicacaoDialog } from "./aplicacao-dialog";
import styles from "./mentoria-tiers.module.css";

/** The three Formatos. Prices are discussed in the first conversation, never shown. */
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
          <div className={styles.body}>
            <p className={styles.lead}>{tier.lead}</p>
            {tier.items ? (
              <ul className={styles.items}>
                {tier.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {tier.groups?.map((group) => (
              <div key={group.title}>
                <p className={styles.groupTitle}>{group.title}</p>
                <ul className={styles.items}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
            {tier.note ? <p className={styles.note}>{tier.note}</p> : null}
          </div>
          <AplicacaoDialog formato={tier.name} formatos={formatos} cta={tier.cta} ctaLabel={tier.ctaLabel} />
        </li>
      ))}
    </ol>
  );
}
