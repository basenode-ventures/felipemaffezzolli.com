import { ContactLinks } from "@/components/contact-links";
import { Intro } from "@/components/intro";
import { Manifesto } from "@/components/manifesto";
import { RoleList } from "@/components/role-list";
import { Section } from "@/components/section";
import { Trajectory } from "@/components/trajectory";
import styles from "./home-page.module.css";

export function HomePage() {
  return (
    <main className={styles.main}>
      <h1 className={styles.name}>
        <span>Felipe</span> <span>Maffezzolli</span>
      </h1>
      <Intro />
      <Trajectory />
      <Manifesto />
      <Section title="Trajetória">
        <RoleList />
      </Section>
      <Section title="Contato">
        <ContactLinks />
      </Section>
    </main>
  );
}
