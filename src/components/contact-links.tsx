import type { CSSProperties } from "react";
import { TrackedLink } from "@/components/tracked-link";
import { displayHref } from "@/lib/format";
import { SITE, contactLinks } from "@/lib/site";
import styles from "./contact-links.module.css";

const others = contactLinks.filter((link) => !link.href.startsWith("mailto:"));

export function ContactLinks() {
  return (
    <div className={styles.box} style={{ "--mail-chars": SITE.email.length } as CSSProperties}>
      <TrackedLink
        className={styles.mail}
        href={`mailto:${SITE.email}`}
        event="contact_click"
        properties={{ channel: "email", location: "footer" }}
      >
        {SITE.email}
      </TrackedLink>
      <ul className={styles.list}>
        {others.map((link) => (
          <li key={link.href}>
            <TrackedLink
              className={styles.link}
              href={link.href}
              event="contact_click"
              // "Hub XP" -> "hubxp", "LinkedIn" -> "linkedin"
              properties={{ channel: link.label.toLowerCase().replace(" ", ""), location: "footer" }}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <span className={styles.label}>{link.label}</span>
              {" "}
              <span className={styles.value}>{displayHref(link.href)}</span>
            </TrackedLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
