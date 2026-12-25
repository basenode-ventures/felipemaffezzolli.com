import { pageMetadata } from "@/lib/seo";
import { PageFrame } from "@/components/page-frame";
import { Section } from "@/components/section";
import { StructuredData } from "@/components/structured-data";
import { TrackedLink } from "@/components/tracked-link";
import { photos } from "@/lib/photos";
import { setup } from "@/lib/setup";
import { SITE } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata("/setup", "Setup", "O que Felipe Maffezzolli usa para trabalhar, criar, viajar e cuidar da saúde.");

const isAmazon = (href: string) => href.includes("amazon.com.br");
const linkLabel = (href: string) => (isAmazon(href) ? "Ver na Amazon" : "Site oficial");

const itemList = {
  "@type": "ItemList",
  name: "Setup de Felipe Maffezzolli",
  url: SITE.url + "/setup",
  itemListElement: setup
    .flatMap((category) => category.items.map((item) => ({ category: category.title, item })))
    .map(({ category, item }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: item.name,
        description: item.note,
        category,
        ...(item.image ? { image: SITE.url + item.image.src } : {}),
        ...(item.href ? { url: item.href } : {}),
      },
    })),
};

export default function SetupPage() {
  return (
    <PageFrame
      title="Setup"
      kicker="Ferramentas"
      lead="O que uso para trabalhar, criar, viajar e cuidar da saúde."
      photo={photos.desk}
    >
      <StructuredData nodes={[itemList]} />
      {setup.map((category, i) => (
        <Section key={category.title} index={String(i + 1).padStart(2, "0")} title={category.title}>
          <ul className={styles.list}>
            {category.items.map((item) => (
              <li key={item.name} className={styles.item}>
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element -- small static product shot
                  <img
                    className={`${styles.image} ${item.image.icon ? styles.icon : ""}`}
                    src={item.image.src}
                    width={item.image.width}
                    height={item.image.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className={styles.image} aria-hidden="true" />
                )}
                <p className={styles.text}>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.note}>{item.note}</span>
                </p>
                {item.href ? (
                  <TrackedLink
                    className={`mono ${styles.buy}`}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${linkLabel(item.href)}: ${item.name}`}
                    event="setup_item_click"
                    properties={{
                      item: item.name,
                      category: category.title,
                      destination: isAmazon(item.href) ? "amazon" : "oficial",
                      url: item.href,
                    }}
                  >
                    {linkLabel(item.href)} ↗
                  </TrackedLink>
                ) : null}
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </PageFrame>
  );
}
