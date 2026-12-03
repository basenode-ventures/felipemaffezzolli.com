import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { LaunchPhoto } from "@/components/launch-photo";
import { Manifesto } from "@/components/manifesto";
import { MentoriaTiers } from "@/components/mentoria-tiers";
import { Portrait } from "@/components/portrait";
import { PressList } from "@/components/press-list";
import { Projects } from "@/components/projects";
import { Section } from "@/components/section";
import { mentoriaLead } from "@/lib/mentoria";
import { press } from "@/lib/press";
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
        <div className={styles.byline}>
          <Portrait variant="mark" sizes="72px" />
          <p className={styles.line}>{heroLine}</p>
        </div>
      </header>

      <Section index="01" title="Manifesto">
        <Manifesto />
      </Section>
      <LaunchPhoto />
      <Section index="02" title="Empresas">
        <Projects />
      </Section>
      <Section index="03" title="Na mídia">
        <PressList items={press.slice(0, 3)} />
        <Link href="/na-midia" className={styles.more}>
          Todas as publicações
        </Link>
      </Section>
      <Section index="04" title="Mentoria">
        <p className={styles.lead}>{mentoriaLead}</p>
        <MentoriaTiers compact />
        <Link href="/mentoria" className={styles.more}>
          Ver os formatos
        </Link>
      </Section>
      <Section index="05" title="Contato">
        <ContactLinks />
        <Link href="/setup" className={styles.more}>
          O que uso no dia a dia
        </Link>
      </Section>
    </main>
  );
}
