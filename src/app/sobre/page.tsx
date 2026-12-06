import type { Metadata } from "next";
import { Manifesto } from "@/components/manifesto";
import { PageFrame } from "@/components/page-frame";
import { RoleList } from "@/components/role-list";
import { Section } from "@/components/section";
import { Trajectory } from "@/components/trajectory";
import { photos } from "@/lib/photos";
import { aboutIntro } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Felipe Maffezzolli: formação parcial em engenharia aeroespacial, Administração de Empresas pela FGV, mercado financeiro, tecnologia e empreendedorismo.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <PageFrame title="Sobre" kicker="Felipe Maffezzolli" lead={aboutIntro[0]} photo={photos.miami}>
      <p className={`reveal ${styles.intro}`}>{aboutIntro[1]}</p>
      <Section index="01" title="Percurso">
        <Trajectory />
      </Section>
      <Section index="02" title="Trabalho">
        <RoleList />
      </Section>
      <Section index="03" title="Manifesto" id="manifesto">
        <Manifesto />
      </Section>
    </PageFrame>
  );
}
