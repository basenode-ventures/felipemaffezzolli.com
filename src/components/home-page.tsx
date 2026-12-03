import { AmbitionScale } from "@/components/ambition-scale";
import { ContactLinks } from "@/components/contact-links";
import { Intro } from "@/components/intro";
import { Manifesto } from "@/components/manifesto";
import { RoleList } from "@/components/role-list";
import { ScaleStrip } from "@/components/scale-strip";
import { Section } from "@/components/section";
import { Trajectory } from "@/components/trajectory";
import { Ventures } from "@/components/ventures";
import { heroLine } from "@/lib/site";
import styles from "./home-page.module.css";

export function HomePage() {
  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <h1 className={styles.name}>
          <span>Felipe</span>
          {" "}
          <span>Maffezzolli</span>
        </h1>
        <p className={styles.tagline}>
          <span className={styles.tagLead}>{heroLine.lead}</span>{" "}
          <span className={styles.tagRest}>{heroLine.rest}</span>
        </p>
      </header>

      <Intro />
      <ScaleStrip />
      <AmbitionScale />
      <Manifesto />
      <Trajectory />
      <Ventures />
      <Section title="Trajetória">
        <RoleList />
      </Section>
      <Section title="Contato">
        <ContactLinks />
      </Section>
    </main>
  );
}
