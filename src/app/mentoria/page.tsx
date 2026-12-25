import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { MentoriaTiers } from "@/components/mentoria-tiers";
import { PageFrame } from "@/components/page-frame";
import { Section } from "@/components/section";
import {
  mentoriaBonus,
  mentoriaGarantia,
  mentoriaKicker,
  mentoriaLead,
  mentoriaMeta,
  mentoriaParaQuem,
  mentoriaPassos,
  mentoriaPreco,
  mentoriaProva,
  mentoriaResultado,
  mentoriaTiers,
  mentoriaTitle,
  mentoriaVagas,
} from "@/lib/mentoria";
import { author, StructuredData } from "@/components/structured-data";
import { SITE } from "@/lib/site";
import { photos } from "@/lib/photos";
import styles from "./page.module.css";

export const metadata = pageMetadata("/mentoria", mentoriaMeta.title, mentoriaMeta.description);

const service = {
  "@type": "Service",
  name: "Mentoria com Felipe Maffezzolli",
  serviceType: "Mentoria empresarial",
  description: mentoriaMeta.description,
  url: SITE.url + "/mentoria",
  inLanguage: SITE.locale,
  provider: { "@id": author["@id"] },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Formatos",
    itemListElement: mentoriaTiers.map((tier) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: tier.name, description: tier.lead },
    })),
  },
};

export default function MentoriaPage() {
  return (
    <PageFrame title={mentoriaTitle} longTitle kicker={mentoriaKicker} lead={mentoriaLead} photo={photos.hubxpTalk}>
      <StructuredData nodes={[service]} />
      <Section title="Para quem">
        <p className={styles.lede}>{mentoriaParaQuem.intro}</p>
        <p className={styles.text}>{mentoriaParaQuem.situacoesIntro}</p>
        <ul className={styles.rows}>
          {mentoriaParaQuem.situacoes.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Section>

      <Section title="O que você leva">
        <p className={styles.lede}>{mentoriaResultado[0]}</p>
        <p className={styles.text}>{mentoriaResultado[1]}</p>
      </Section>

      <Section title="Como funciona">
        <ol className={styles.steps}>
          {mentoriaPassos.map((passo) => (
            <li key={passo}>{passo}</li>
          ))}
        </ol>
      </Section>

      <Section title="De onde eu falo">
        {mentoriaProva.map((p) => (
          <p key={p} className={styles.text}>
            {p}
          </p>
        ))}
        <Link href="/na-midia" className="arrow-link">
          Ver todas as publicações
        </Link>
      </Section>

      <Section title="Formatos" wide>
        <MentoriaTiers />
      </Section>

      <Section title="Junto com o Programa">
        <ul className={styles.rows}>
          {mentoriaBonus.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={styles.text}>{mentoriaBonus.note}</p>
      </Section>

      <Section title="Garantia">
        <p className={styles.text}>{mentoriaGarantia.intro}</p>
        <p className={`reveal ${styles.promise}`}>{mentoriaGarantia.promessa}</p>
        <p className={styles.text}>{mentoriaGarantia.conversa}</p>
      </Section>

      <Section title="Vagas e prazo">
        {mentoriaVagas.map((p) => (
          <p key={p} className={styles.text}>
            {p}
          </p>
        ))}
      </Section>

      <p className={styles.note}>{mentoriaPreco}</p>
    </PageFrame>
  );
}
