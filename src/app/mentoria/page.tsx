import type { Metadata } from "next";
import { MentoriaTiers } from "@/components/mentoria-tiers";
import { PageFrame } from "@/components/page-frame";
import { mentoriaLead, mentoriaNote } from "@/lib/mentoria";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Mentoria",
  description: "Mentoria com Felipe Maffezzolli: sessão avulsa, programa de 90 dias e advisory.",
  alternates: { canonical: "/mentoria" },
};

export default function MentoriaPage() {
  return (
    <PageFrame title="Mentoria" lead={mentoriaLead}>
      <MentoriaTiers />
      <p className={styles.note}>{mentoriaNote}</p>
    </PageFrame>
  );
}
