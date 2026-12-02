import type { Metadata } from "next";
import { PageFrame } from "@/components/page-frame";
import { ProjectList } from "@/components/project-list";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Empresas e produtos de Felipe Maffezzolli: Hub XP, Élégant, 4ever, Prontu e 7Group.",
  alternates: { canonical: "/projetos" },
};

export default function ProjetosPage() {
  return (
    <PageFrame eyebrow="Projetos" title="O que construo">
      <ProjectList as="h2" />
    </PageFrame>
  );
}
