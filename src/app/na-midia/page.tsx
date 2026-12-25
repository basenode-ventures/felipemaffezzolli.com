import { pageMetadata } from "@/lib/seo";
import { PageFrame } from "@/components/page-frame";
import { PressList } from "@/components/press-list";
import { press } from "@/lib/press";

export const metadata = pageMetadata("/na-midia", "Na mídia", "Artigos e entrevistas com Felipe Maffezzolli sobre IA, trabalho e empresas.");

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
