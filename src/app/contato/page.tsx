import type { Metadata } from "next";
import { ContactLinks } from "@/components/contact-links";
import { PageFrame } from "@/components/page-frame";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description: `Fale com ${SITE.name}: e-mail e redes.`,
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  return (
    <PageFrame
      eyebrow="Contato"
      title="Vamos conversar"
      lead="Para assuntos profissionais, prefira o e-mail."
    >
      <ContactLinks />
    </PageFrame>
  );
}
