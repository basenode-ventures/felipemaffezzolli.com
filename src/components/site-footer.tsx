import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { SITE } from "@/lib/site";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer id="contato" className={styles.footer} aria-labelledby="contato-title">
      <p className={`mono ${styles.kicker}`}>
        <span className={styles.dot} aria-hidden="true" />
        <span id="contato-title">Contato</span>
      </p>
      <p className={styles.lead}>Para assuntos profissionais, prefira o e-mail.</p>
      <ContactLinks />
      <div className={`mono ${styles.base}`}>
        <span>© {new Date().getFullYear()} {SITE.name}</span>
        <Link href="/setup" className={styles.baseLink}>
          Setup
        </Link>
      </div>
    </footer>
  );
}
