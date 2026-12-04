import type { Metadata } from "next";
import { PageFrame } from "@/components/page-frame";
import { PressList } from "@/components/press-list";
import { press } from "@/lib/press";

export const metadata: Metadata = {
  title: "Na mídia",
  description: "Artigos e entrevistas com Felipe Maffezzolli sobre IA, trabalho e empresas.",
  alternates: { canonical: "/na-midia" },
};

export default function NaMidiaPage() {
  return (
    <PageFrame
      title="Na mídia"
      kicker={`${press.length} publicações`}
      lead="Artigos e entrevistas, do mais recente ao mais antigo."
    >
      <PressList items={press} />
    </PageFrame>
  );
}
