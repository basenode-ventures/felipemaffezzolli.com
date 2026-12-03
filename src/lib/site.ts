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
};

export type TrajectoryStep = {
  label: string;
};

export const SITE = {
  name: "Felipe Maffezzolli",
  subtitle: "Empreendedor global",
  domain: "felipemaffezzolli.com",
  url: "https://www.felipemaffezzolli.com",
  email: "felipe@hubxp.com.br",
  locale: "pt-BR",
  description:
    "Felipe Maffezzolli, empreendedor global. Sobre, manifesto, trajetória e contato.",
} as const;

export const navItems: NavItem[] = [
  {
    label: "Sobre",
    href: "/sobre",
  },
  {
    label: "Contato",
    href: "/contato",
  },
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
  "Sou Felipe Maffezzolli, empreendedor global. Construo e invisto em empresas de tecnologia.",
  "Da engenharia aeroespacial ao mercado financeiro, da tecnologia ao empreendedorismo.",
] as const;

export const trajectory: TrajectoryStep[] = [
  { label: "Engenharia Aeroespacial" },
  { label: "Mercado Financeiro" },
  { label: "Tecnologia" },
  { label: "Empreendedorismo" },
];

export const manifestoPrinciples: ManifestoPrinciple[] = [
  {
    title: "O agora",
    body: "O momento mais importante da história é agora. Nunca houve momento melhor para construir: ferramentas baratas, conhecimento aberto, alavancagem máxima. Escolho um problema na fronteira, quanto mais difícil melhor, e ataco.",
  },
  {
    title: "A fronteira",
    body: "Mais mentes deveriam trabalhar na fronteira do conhecimento. Cada descoberta aumenta a esfera, e uma esfera maior tem mais superfície. S = 4πr².",
  },
  {
    title: "Abundância",
    body: "O futuro pode ser maravilhoso e abundante. Escassez é quase sempre falta de conhecimento.",
  },
  {
    title: "Espalhar",
    body: "Conhecimento precisa se espalhar. Uma ideia trancada numa mente é boato. Compartilhada, ela compõe.",
  },
  {
    title: "Progresso",
    body: "Recompensa por progresso, não por promessa. O que vale é o que foi entregue.",
  },
  {
    title: "A máquina",
    body: "A máquina de vendas é o pilar para escalar qualquer empresa.",
  },
  {
    title: "O prêmio",
    body: "Busco resolver problemas pelos quais gente rica paga um prêmio.",
  },
];

export const basenodeLink = {
  label: "basenode.ventures",
  href: "https://basenode.ventures",
} as const;

export function getPageTitle(segment: string): string {
  return `${segment} · ${SITE.name}`;
}

export function principleIndex(index: number): string {
  const total = String(manifestoPrinciples.length).padStart(2, "0");
  const current = String(index + 1).padStart(2, "0");
  return `${current} / ${total}`;
}
