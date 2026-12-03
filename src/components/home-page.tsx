import { ContactLinks } from "@/components/contact-links";
import { Manifesto } from "@/components/manifesto";
import { Section } from "@/components/section";
import { Ventures } from "@/components/ventures";
import { heroLine } from "@/lib/site";
import styles from "./home-page.module.css";

export function HomePage() {
  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <h1 className={styles.name}>
          <span>Felipe</span>{" "}
          <span>Maffezzolli</span>
        </h1>
        <p className={styles.line}>{heroLine}</p>
      </header>

      <Section index="01" title="Manifesto">
        <Manifesto />
      </Section>
      <Section index="02" title="Empresas">
        <Ventures />
      </Section>
      <Section index="03" title="Contato">
        <ContactLinks />
      </Section>
    </main>
  );
}
