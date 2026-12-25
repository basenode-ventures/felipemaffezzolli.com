import { author, StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/seo";
import { Manifesto } from "@/components/manifesto";
import { PageFrame } from "@/components/page-frame";
import { Section } from "@/components/section";
import { Trajectory } from "@/components/trajectory";
import { photos } from "@/lib/photos";
import { aboutIntro } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata("/sobre", "Sobre", "Felipe Maffezzolli: formação parcial em engenharia aeroespacial, Administração de Empresas pela FGV, mercado financeiro, tecnologia e empreendedorismo.");

export default function SobrePage() {
  return (
    <PageFrame title="Sobre" kicker="Felipe Maffezzolli" lead={aboutIntro[0]} photo={photos.miami}>
      <StructuredData nodes={[{ "@type": "ProfilePage", url: author.url, mainEntity: author }]} />
      <p className={`reveal ${styles.intro}`}>{aboutIntro[1]}</p>
      <Section index="01" title="Percurso">
        <Trajectory />
      </Section>
      <Section index="02" title="Manifesto" id="manifesto">
        <Manifesto />
      </Section>
    </PageFrame>
  );
}
