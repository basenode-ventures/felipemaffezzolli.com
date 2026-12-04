export type MentoriaTier = {
  name: string;
  items: string[];
};

export const mentoriaTiers: MentoriaTier[] = [
  {
    name: "Sessão de Fronteira",
    items: ["2h ao vivo", "Memo escrito em até 48h com diagnóstico e próximos passos"],
  },
  {
    name: "Programa 90 dias",
    items: [
      "6 sessões quinzenais de 90 min",
      "Canal direto",
      "Diagnóstico",
      "Plano de 90 dias com metas",
      "Desenho da máquina de vendas",
      "Revisão de arquitetura de tecnologia e IA",
      "Até 3 apresentações da rede",
    ],
  },
  {
    name: "Advisory",
    items: [
      "Board mensal",
      "Revisão de decisões grandes",
      "Contratação de cargos-chave",
      "Parte negociável em equity",
      "Vagas limitadas",
      "Só por aplicação",
    ],
  },
];

export const mentoriaLead =
  "Conversas sobre empresa, vendas, tecnologia e IA com quem está construindo.";

export const mentoriaNote = "Vagas limitadas. Conversa inicial antes de qualquer proposta.";
