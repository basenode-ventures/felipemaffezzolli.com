export type SiteLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavItem = {
  label: string;
  href: string;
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

export const SITE = {
  name: "Felipe Maffezzolli",
  subtitle: "Empreendedor global",
  domain: "felipemaffezzolli.com",
  url: "https://www.felipemaffezzolli.com",
  email: "contato@felipemaffezzolli.com",
  locale: "pt-BR",
  description:
    "Felipe Maffezzolli constrói empresas de tecnologia. Conheça a Hub XP e a basenode.ventures e leia artigos sobre software, infraestrutura e IA.",
} as const;

export const navItems: NavItem[] = [
  { label: "Sobre", href: "/sobre" },
  { label: "Blog", href: "/blog" },
  { label: "Livros", href: "/livros" },
  { label: "Mentoria", href: "/mentoria" },
  { label: "Mídia", href: "/na-midia" },
  { label: "Setup", href: "/setup" },
];

/** Verified public contact links only. */
export const contactLinks: SiteLink[] = [
  {
    label: "E-mail",
    href: `mailto:${SITE.email}`,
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
    href: "https://www.tiktok.com/@felipe.maffezzolli",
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
  "Formação parcial em engenharia aeroespacial e graduação em Administração de Empresas pela FGV. Passei pelo mercado financeiro e pela tecnologia antes de empreender.",
] as const;

export const heroLine = "Construo empresas de tecnologia. E\u00a0posso ajudar a sua.";

export const trajectory: TrajectoryStep[] = [
  {
    label: "Engenharia Aeroespacial",
    detail: "Formação parcial",
  },
  {
    label: "Administração de Empresas",
    detail: "FGV",
  },
  {
    label: "Mercado Financeiro",
  },
  {
    label: "Tecnologia",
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
  {
    name: "Prontu",
    href: "https://useprontu.com.br",
    line: "Histórico de exames entre laboratórios, com acesso por QR.",
    logo: { src: "/images/logos/prontu-white.svg", width: 232, height: 87, scale: 1.15 },
  },
  {
    name: "CDILSON",
    href: "https://cdilson.com.br",
    line: "O CDI comparado com Ibovespa, dólar, ouro e bitcoin.",
    logo: { src: "/images/logos/cdilson-white.svg", width: 438, height: 84 },
  },
  {
    name: "Skinshot",
    href: "https://skinshot.care",
    line: "Análise de pele por IA a partir de uma selfie, para marcas de beleza.",
    logo: { src: "/images/logos/skinshot-white.svg", width: 568, height: 120 },
  },
  {
    name: "Toki",
    href: "https://www.apptoki.com.br",
    line: "Gestão de obras e reformas em um só lugar.",
    logo: { src: "/images/logos/toki-white.svg", width: 194, height: 89 },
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
    body: "Cada descoberta aumenta a esfera do que sabemos. E uma esfera maior toca mais do desconhecido. Precisamos de mais gente na fronteira do conhecimento.",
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
