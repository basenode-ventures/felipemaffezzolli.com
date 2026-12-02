import type { Metadata } from "next";
import { Intro } from "@/components/intro";
import { PageFrame } from "@/components/page-frame";
import { RoleList } from "@/components/role-list";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Bio e trajetória de Felipe Maffezzolli: Hub XP e Rocketseat Experts Club.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <PageFrame eyebrow="Sobre" title="Quem eu sou">
      <Intro />
      <Section title="Trajetória">
        <RoleList />
      </Section>
    </PageFrame>
  );
}
