import { pageMetadata } from "@/lib/seo";
import { PageFrame } from "@/components/page-frame";
import { PressList } from "@/components/press-list";
import { StructuredData, author } from "@/components/structured-data";
import { press } from "@/lib/press";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata("/na-midia", "Na mídia", "Artigos e entrevistas com Felipe Maffezzolli sobre IA, trabalho e empresas.");

const itemList = {
  "@type": "ItemList",
  name: "Felipe Maffezzolli na mídia",
  url: SITE.url + "/na-midia",
  itemListElement: press.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "NewsArticle",
      headline: item.title,
      url: item.href,
      datePublished: item.date,
      publisher: { "@type": "Organization", name: item.outlet },
      mentions: { "@id": author["@id"] },
    },
  })),
};

export default function NaMidiaPage() {
  return (
    <PageFrame
      title="Na mídia"
      kicker={`${press.length} publicações`}
      lead="Artigos e entrevistas, do mais recente ao mais antigo."
    >
      <StructuredData nodes={[itemList]} />
      <PressList items={press} />
    </PageFrame>
  );
}
