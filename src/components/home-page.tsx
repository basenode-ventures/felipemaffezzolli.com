import { ContactLinks } from "@/components/contact-links";
import { Intro } from "@/components/intro";
import { ProjectList } from "@/components/project-list";
import { RoleList } from "@/components/role-list";
import { Section } from "@/components/section";
import styles from "./home-page.module.css";

export function HomePage() {
  return (
    <main className={styles.main}>
      <h1 className={styles.name}>
        <span>Felipe</span> <span>Maffezzolli</span>
      </h1>
      <Intro />
      <Section title="Projetos">
        <ProjectList as="h3" />
      </Section>
      <Section title="Trajetória">
        <RoleList />
      </Section>
      <Section title="Contato">
        <ContactLinks />
      </Section>
    </main>
  );
}
