import type { Metadata } from "next";
import { Intro } from "@/components/intro";
import { PageFrame } from "@/components/page-frame";
import { Projects } from "@/components/projects";
import { RoleList } from "@/components/role-list";
import { Section } from "@/components/section";
import { Trajectory } from "@/components/trajectory";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Felipe Maffezzolli: engenharia aeroespacial, mercado financeiro, tecnologia e empreendedorismo.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <PageFrame title="Sobre">
      <Intro />
      <Section index="01" title="Percurso">
        <Trajectory />
      </Section>
      <Section index="02" title="Trabalho">
        <RoleList />
      </Section>
      <Section index="03" title="Empresas">
        <Projects />
      </Section>
    </PageFrame>
  );
}
