import type { Metadata } from "next";
import { Intro } from "@/components/intro";
import { PageFrame } from "@/components/page-frame";
import { RoleList } from "@/components/role-list";
import { Section } from "@/components/section";
import { Trajectory } from "@/components/trajectory";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Bio e trajetória de Felipe Maffezzolli, empreendedor global. Constrói na fronteira.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <PageFrame eyebrow="Sobre" title="Quem eu sou">
      <Intro />
      <Trajectory />
      <Section title="Trajetória">
        <RoleList />
      </Section>
    </PageFrame>
  );
}
