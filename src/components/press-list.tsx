import { type PressItem, formatPressDate } from "@/lib/press";
import styles from "./press-list.module.css";

export function PressList({
  items,
  showSponsored = true,
}: {
  items: PressItem[];
  /** Home hides the brand-content label; /na-midia keeps it. */
  showSponsored?: boolean;
}) {
  return (
    <ol className={styles.list}>
      {items.map((item) => (
        <li key={item.href} className={styles.item}>
          <p className={styles.meta}>
            <time dateTime={item.date}>{formatPressDate(item.date)}</time>
            <span>{item.outlet}</span>
            {showSponsored && item.sponsored ? (
              <span className={styles.label}>conteúdo de marca</span>
            ) : null}
          </p>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.title}
          >
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );
}
