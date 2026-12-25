import { SITE, contactLinks } from "@/lib/site";

export const author = {
  "@type": "Person",
  "@id": SITE.url + "/#autor",
  name: SITE.name,
  url: SITE.url + "/sobre",
  sameAs: contactLinks.filter(({ label }) =>
    ["LinkedIn", "Instagram", "TikTok", "X", "GitHub"].includes(label)
  ).map(({ href }) => href),
};

export function StructuredData({ nodes }: { nodes: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}
