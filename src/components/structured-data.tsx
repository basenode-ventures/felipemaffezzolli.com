import { photos } from "@/lib/photos";
import { SITE, contactLinks } from "@/lib/site";

export const author = {
  "@type": "Person",
  "@id": SITE.url + "/#autor",
  name: SITE.name,
  url: SITE.url + "/sobre",
  image: SITE.url + photos.miami.src.src,
  jobTitle: "Empreendedor",
  email: SITE.email,
  sameAs: contactLinks.filter(({ label }) =>
    ["LinkedIn", "Instagram", "TikTok", "X", "GitHub"].includes(label)
  ).map(({ href }) => href),
};

export function StructuredData({ nodes }: { nodes: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}
