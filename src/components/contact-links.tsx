import type { CSSProperties } from "react";
import { displayHref } from "@/lib/format";
import { SITE, contactLinks } from "@/lib/site";
import styles from "./contact-links.module.css";

const others = contactLinks.filter((link) => !link.href.startsWith("mailto:"));

export function ContactLinks() {
  return (
    <div className={styles.box} style={{ "--mail-chars": SITE.email.length } as CSSProperties}>
      <a className={styles.mail} href={`mailto:${SITE.email}`}>
        {SITE.email}
      </a>
      <ul className={styles.list}>
        {others.map((link) => (
          <li key={link.href}>
            <a
              className={styles.link}
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <span className={styles.label}>{link.label}</span>
              {" "}
              <span className={styles.value}>{displayHref(link.href)}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
