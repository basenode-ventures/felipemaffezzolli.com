import type { StaticImageData } from "next/image";
import airport from "@/assets/photos/airport.jpg";
import desk from "@/assets/photos/desk.jpg";
import frontInFloripa from "@/assets/photos/front-in-floripa.jpg";
import hubxpTalk from "@/assets/photos/hubxp-talk.jpg";
import miami from "@/assets/photos/miami.jpg";
import stage from "@/assets/photos/stage.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** CSS object-position: keeps the subject in frame when cropped. */
  focus: string;
  caption?: string;
};

/** Every photo of Felipe on the site, in one place. */
export const photos = {
  stage: {
    src: stage,
    alt: "Felipe Maffezzolli no palco, falando para a plateia",
    focus: "50% 32%",
  },
  frontInFloripa: {
    src: frontInFloripa,
    alt: "Felipe Maffezzolli e Paulo G. De Mitri no palco, com a plateia ao fundo",
    focus: "50% 45%",
    caption: "Front in Floripa, 2025. Com Paulo G. De Mitri, Vercel.",
  },
  hubxpTalk: {
    src: hubxpTalk,
    alt: "Felipe Maffezzolli apresentando na Hub XP",
    focus: "30% 30%",
  },
  miami: {
    src: miami,
    alt: "Felipe Maffezzolli de braços cruzados, à noite",
    focus: "60% 55%",
  },
  desk: {
    src: desk,
    alt: "Felipe Maffezzolli trabalhando em dois monitores",
    focus: "45% 50%",
  },
  airport: {
    src: airport,
    alt: "Felipe Maffezzolli no aeroporto, com notebook e café",
    focus: "55% 50%",
  },
} satisfies Record<string, Photo>;
