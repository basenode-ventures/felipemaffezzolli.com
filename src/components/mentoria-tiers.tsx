import { applyHref, mentoriaTiers } from "@/lib/mentoria";
import styles from "./mentoria-tiers.module.css";

/** `compact` (home): name and price only. Full (/mentoria): what is included and the apply link. */
export function MentoriaTiers({ compact = false }: { compact?: boolean }) {
  return (
    <ol className={styles.list}>
      {mentoriaTiers.map((tier) => (
        <li key={tier.name} className={styles.tier}>
          <h3 className={styles.name}>{tier.name}</h3>
          <p className={styles.price}>a partir de {tier.price}</p>
          {compact ? null : (
            <>
              <ul className={styles.items}>
                {tier.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a
                className={styles.apply}
                href={applyHref(tier)}
                aria-label={`Aplicar para ${tier.name}`}
              >
                Aplicar
              </a>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
