export type PressItem = {
  outlet: string;
  /** ISO date, yyyy-mm-dd. */
  date: string;
  title: string;
  href: string;
  /** Paid placement (PressWorks): shown with a "conteúdo de marca" label. */
  sponsored?: boolean;
};

const items: PressItem[] = [
  {
    outlet: "Você RH (Abril)",
    date: "2026-08-21",
    title: "IA pode criar uma geração de profissionais que sabe pedir, mas não sabe pensar",
    href: "https://vocerh.abril.com.br/futurodotrabalho/ia-pode-criar-uma-geracao-de-profissionais-que-sabe-pedir-mas-nao-sabe-pensar/",
  },
  {
    outlet: "Jornal Empresas & Negócios",
    date: "2026-08-12",
    title:
      "A nova alfabetização do mercado de trabalho será em inteligência artificial, afirma especialista",
    href: "https://jornalempresasenegocios.com.br/carreira-e-mercado-de-trabalho/a-nova-alfabetizacao-do-mercado-de-trabalho-sera-em-inteligencia-artificial-afirma-especialista/",
  },
  {
    outlet: "Valor Econômico, PressWorks",
    date: "2026-09-30",
    title: "IA ganha autonomia e obriga RH a criar novas regras de supervisão nas empresas",
    href: "https://valor.globo.com/patrocinado/pressworks/noticia/2026/09/30/ia-ganha-autonomia-e-obriga-rh-a-criar-novas-regras-de-supervisao-nas-empresas-1.ghtml",
    sponsored: true,
  },
  {
    outlet: "Empreende S/A",
    date: "2026-10-13",
    title:
      "Empresas começam a delegar trabalho à inteligência artificial e colocam gestores diante de nova decisão",
    href: "https://empreendesa.com/empresas-comecam-a-delegar-trabalho-a-inteligencia-artificial-e-colocam-gestores-diante-de-nova-decisao/",
  },
  {
    outlet: "Empreende S/A",
    date: "2026-10-19",
    title:
      "Empresas avançam na contratação de 'funcionários digitais' e criam novo desafio para gestores",
    href: "https://empreendesa.com/empresas-avancam-na-contratacao-de-funcionarios-digitais-e-criam-novo-desafio-para-gestores/",
  },
  {
    outlet: "Sol FM",
    date: "2026-10-07",
    title: "IA assume tarefas de entrada e empresas podem enfrentar escassez de líderes no futuro",
    href: "https://sol.fm.br/radio/ia-assume-tarefas-de-entrada-e-empresas-podem-enfrentar-escassez-de-lideres-no-futuro/",
  },
  {
    outlet: "Revista PEGN, PressWorks",
    date: "2026-10-01",
    title:
      "O novo luxo é o acesso: experiências exclusivas ganham espaço na estratégia das marcas de alta renda",
    href: "https://revistapegn.globo.com/conteudo-de-marca/pressworks/noticia/2026/10/o-novo-luxo-e-o-acesso-experiencias-exclusivas-ganham-espaco-na-estrategia-das-marcas-de-alta-renda-1.ghtml",
    sponsored: true,
  },
  {
    outlet: "Empreende S/A",
    date: "2026-09-28",
    title: "Para o empresário de alto desempenho, networking não é coincidência. É planejamento",
    href: "https://empreendesa.com/para-o-empresario-de-alto-desempenho-networking-nao-e-coincidencia-e-planejamento/",
  },
  {
    outlet: "Jornal do Belém",
    date: "2026-10-05",
    title:
      "Eventos de luxo com grupos menores ampliam conversão e fortalecem relacionamento com clientes de alta renda",
    href: "https://jornaldobelem.com.br/noticia/150793/eventos-de-luxo-com-grupos-menores-ampliam-conversao-e-fortalecem-relacionamento-com-clientes-de-alta-renda",
  },
  {
    outlet: "Jornal do Belém",
    date: "2026-07-16",
    title: "Cibersegurança ainda é ponto cego para o empreendedor brasileiro, alerta especialista",
    href: "https://jornaldobelem.com.br/noticia/138978/ciberseguranca-ainda-e-ponto-cego-para-o-empreendedor-brasileiro-alerta-especialista",
  },
];

/** Newest first. */
export const press: PressItem[] = [...items].sort((a, b) => b.date.localeCompare(a.date));

/** Prestige outlets for the home, in the order Felipe chose. Not newest-first. */
const HOME_PRESS_HREFS = [
  "https://vocerh.abril.com.br/futurodotrabalho/ia-pode-criar-uma-geracao-de-profissionais-que-sabe-pedir-mas-nao-sabe-pensar/",
  "https://valor.globo.com/patrocinado/pressworks/noticia/2026/09/30/ia-ganha-autonomia-e-obriga-rh-a-criar-novas-regras-de-supervisao-nas-empresas-1.ghtml",
  "https://revistapegn.globo.com/conteudo-de-marca/pressworks/noticia/2026/10/o-novo-luxo-e-o-acesso-experiencias-exclusivas-ganham-espaco-na-estrategia-das-marcas-de-alta-renda-1.ghtml",
] as const;

export const homePress: PressItem[] = HOME_PRESS_HREFS.map((href) => {
  const item = items.find((entry) => entry.href === href);
  if (!item) throw new Error(`Unknown home press href: ${href}`);
  return item;
});

/** "2026-08-21" -> "21/08/2026" */
export function formatPressDate(iso: string): string {
  return iso.split("-").reverse().join("/");
}
