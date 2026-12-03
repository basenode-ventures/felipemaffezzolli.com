export type SiteLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavItem = {
  label: string;
  href: string;
};

export type Role = {
  title: string;
  org: string;
  orgHref?: string;
  location?: string;
  period: string;
  summary: string;
};

export type ManifestoPrinciple = {
  title: string;
  body: string;
  formula?: string;
};

export type TrajectoryStep = {
  label: string;
  detail?: string;
};

export type Project = {
  name: string;
  href: string;
  line: string;
  /** White SVG from public/images/logos, intrinsic size from its viewBox. */
  logo: { src: string; width: number; height: number; /** optical correction for padded artwork */ scale?: number };
};

/** The one place the portrait lives. Swap these files and numbers to change it site-wide. */
export const PORTRAIT = {
  src: "/images/portrait/avatar-512.jpg",
  webpSrcSet:
    "/images/portrait/avatar-256.webp 256w, /images/portrait/avatar-512.webp 512w",
  width: 512,
  height: 512,
  alt: "Felipe Maffezzolli",
} as const;

export const SITE = {
  name: "Felipe Maffezzolli",
  subtitle: "Empreendedor global",
  domain: "felipemaffezzolli.com",
  url: "https://www.felipemaffezzolli.com",
  email: "felipe@hubxp.com.br",
  locale: "pt-BR",
  description:
    "Felipe Maffezzolli, empreendedor global. Hub XP e basenode.ventures.",
} as const;

export const navItems: NavItem[] = [
  { label: "Sobre", href: "/sobre" },
  { label: "Na mídia", href: "/na-midia" },
  { label: "Mentoria", href: "/mentoria" },
  { label: "Setup", href: "/setup" },
  { label: "Contato", href: "/contato" },
];

export const roles: Role[] = [
  {
    title: "Fundador",
    org: "Hub XP",
    orgHref: "https://www.hubxp.com.br",
    period: "set 2021 a hoje",
    summary:
      "Fábrica de software e talentos: mobile, web, cloud e agentes de IA. Acelera empresas com software sob medida.",
  },
  {
    title: "Criador de conteúdo",
    org: "Rocketseat Experts Club",
    location: "Remoto",
    period: "jun 2021 a mai 2024",
    summary: "Aulas práticas de backend em vídeo.",
  },
];

/** Verified public contact links only. */
export const contactLinks: SiteLink[] = [
  {
    label: "E-mail",
    href: "mailto:felipe@hubxp.com.br",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/felipe-santana-maffezzolli/",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/felipemaffezzolli/",
    external: true,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@felipe.maffezzoll",
    external: true,
  },
  {
    label: "X",
    href: "https://x.com/FeMaffezzolli",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/FeMaffezzolli",
    external: true,
  },
  {
    label: "Hub XP",
    href: "https://www.hubxp.com.br",
    external: true,
  },
];

export const aboutIntro = [
  "Construo empresas de tecnologia. A Hub XP, desde 2021, e a basenode.ventures.",
  "Estudei engenharia aeroespacial por 3 anos, sem me formar, e fiz especialização em matemática aplicada. Passei pelo mercado financeiro e pela tecnologia antes de empreender.",
] as const;

export const heroLine = "Construo empresas de tecnologia.";

export const trajectory: TrajectoryStep[] = [
  {
    label: "Engenharia Aeroespacial",
    detail: "3 anos, sem se formar",
  },
  {
    label: "Mercado Financeiro",
  },
  {
    label: "Tecnologia",
    detail: "Matemática aplicada",
  },
  {
    label: "Empreendedorismo",
  },
];

export const projects: Project[] = [
  {
    name: "Hub XP",
    href: "https://www.hubxp.com.br",
    line: "Software, IA e engenharia sob medida para empresas.",
    logo: { src: "/images/logos/hubxp-white.svg", width: 733, height: 227 },
  },
  {
    name: "basenode.ventures",
    href: "https://basenode.ventures",
    line: "Empresas na fronteira do conhecimento.",
    logo: { src: "/images/logos/basenode-white.svg", width: 706, height: 102 },
  },
  {
    name: "Élégant",
    href: "https://elegant.club",
    line: "Experiências por convite para marcas e clientes de alta renda.",
    logo: { src: "/images/logos/elegant-white.svg", width: 304, height: 72 },
  },
  {
    name: "7Group",
    href: "https://7group.com.br",
    line: "Produtora de eventos corporativos e sociais.",
    logo: { src: "/images/logos/7group-white.svg", width: 960, height: 790, scale: 1.3 },
  },
];

export const manifestoPrinciples: ManifestoPrinciple[] = [
  {
    title: "Agora",
    body: "Nunca foi tão barato construir. Ferramentas e conhecimento abertos fazem deste o momento mais importante da história.",
  },
  {
    title: "A fronteira",
    body: "Mais mentes deveriam trabalhar nos problemas difíceis. Quanto mais difícil, menos gente tentando.",
  },
  {
    title: "A esfera",
    body: "Cada descoberta aumenta a esfera do que sabemos. E uma esfera maior toca mais do desconhecido.",
    formula: "S = 4πr²",
  },
  {
    title: "Abundância",
    body: "Escassez é, quase sempre, falta de conhecimento. O futuro pode ser abundante.",
  },
  {
    title: "Espalhar",
    body: "Uma ideia guardada não muda nada. Compartilhada, ela compõe.",
  },
  {
    title: "Progresso",
    body: "Progresso, não promessa. O que conta é o que foi entregue.",
  },
];

export function getPageTitle(segment: string): string {
  return `${segment} · ${SITE.name}`;
}
