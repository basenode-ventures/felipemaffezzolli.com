export type MentoriaTier = {
  name: string;
  /** Visible button text; `ctaLabel` repeats it with the full Formato name for screen readers. */
  cta: string;
  ctaLabel: string;
  lead: string;
  items?: string[];
  groups?: { title: string; items: string[] }[];
  note?: string;
};

export const mentoriaTiers: MentoriaTier[] = [
  {
    name: "Sessão de Fronteira",
    cta: "Aplicar para a Sessão",
    ctaLabel: "Aplicar para a Sessão de Fronteira",
    lead: "2h ao vivo. Em até 48h você recebe um memo escrito, com diagnóstico e próximos passos.",
    note: "Se você seguir da Sessão para o Programa, o valor da Sessão entra como abatimento.",
  },
  {
    name: "Programa 90 dias",
    cta: "Aplicar para o Programa",
    ctaLabel: "Aplicar para o Programa 90 dias",
    lead: "Para quem quer sair do diagnóstico com um plano e execução acompanhada, em 90 dias.",
    items: ["6 sessões quinzenais de 90 minutos, comigo.", "Canal direto durante o programa."],
    groups: [
      {
        title: "O que a gente faz nos 90 dias:",
        items: [
          "Diagnóstico da empresa.",
          "Plano de 90 dias com metas.",
          "Desenho da máquina de vendas.",
          "Revisão da arquitetura de tecnologia e IA.",
          "Até 3 apresentações a pessoas da minha rede.",
        ],
      },
      {
        title: "Como eu reduzo o seu esforço:",
        items: [
          "As entregas são feitas junto com você, na sessão, e não mandadas prontas no fim.",
          "Você pode enviar números, organograma e o problema antes da primeira sessão.",
          "Depois de cada sessão, você recebe um memo escrito com o que foi decidido e o próximo passo.",
        ],
      },
    ],
  },
  {
    name: "Advisory",
    cta: "Aplicar para o Advisory",
    ctaLabel: "Aplicar para o Advisory",
    lead: "Para empresas que querem alguém de fora sentado à mesa nas decisões grandes.",
    items: [
      "Board mensal.",
      "Revisão de decisões grandes.",
      "Apoio na contratação de cargos-chave.",
      "Parte do acordo pode ser em equity, a combinar.",
    ],
    note: "Só por aplicação.",
  },
];

export const mentoriaMeta = {
  title: "Mentoria para quem dirige uma empresa",
  description:
    "Mentoria com Felipe Maffezzolli para aumentar a eficiência da empresa e, com isso, melhorar as margens de lucro. Sessão de 2h, programa de 90 dias ou advisory. Só por aplicação.",
};

export const mentoriaKicker = "Empresa, vendas, tecnologia e IA";

export const mentoriaTitle = "Aumentar a eficiência e, com isso, melhorar as margens de lucro, em 90 dias.";

export const mentoriaLead =
  "Você aplica, eu leio pessoalmente e respondo em até 2 dias úteis. A gente conversa antes de qualquer proposta e só segue se fizer sentido para os dois lados.";

/** The Mentoria block on the home page. */
export const mentoriaHomeLine = "Você aplica, eu leio pessoalmente e respondo em até 2 dias úteis.";

export const mentoriaParaQuem = {
  intro:
    "Dono, sócio ou executivo de uma empresa que tem uma decisão grande pela frente e quer pensar nela com alguém que já passou por isso.",
  situacoesIntro: "Costumam chegar com uma destas situações:",
  situacoes: [
    "Uma contratação de cargo-chave.",
    "Uma decisão grande que ninguém na empresa consegue revisar de fora.",
    "Venda que acontece, mas sem processo desenhado.",
    "Tecnologia e IA que a empresa ainda não sabe onde encaixar.",
  ],
};

export const mentoriaResultado = [
  "O trabalho aponta para isto: aumentar a eficiência da empresa e, com isso, melhorar as margens de lucro.",
  "No Programa de 90 dias, você termina com quatro coisas na mão: um diagnóstico da empresa, um plano de 90 dias com metas, a máquina de vendas desenhada e a arquitetura de tecnologia e IA revisada.",
];

export const mentoriaPassos = [
  "Você aplica. Leva uns minutos. O formulário pergunta sobre a empresa e o que você quer resolver nos próximos 90 dias.",
  "Eu leio a sua aplicação pessoalmente e respondo em até 2 dias úteis.",
  "A gente conversa antes de qualquer proposta.",
  "Se fizer sentido, escolhemos o Formato.",
];

export const mentoriaProva = [
  "Tenho formação parcial em engenharia aeroespacial e me formei em Administração de Empresas pela FGV. Fiz especialização em matemática aplicada. Passei pelo mercado financeiro e pela tecnologia antes de empreender. Hoje construo empresas de tecnologia.",
  "Dei aulas práticas de backend em vídeo no Rocketseat Experts Club, de 2021 a 2024. Subi ao palco no Front in Floripa, em 2025. Falei para a imprensa sobre IA e trabalho em Você RH (Abril), Empreende S/A, Jornal Empresas & Negócios e Sol FM.",
  "Já atendi empresas nesses temas. A mentoria de pessoa para pessoa começa agora.",
];

export const mentoriaBonus = {
  items: [
    "Até 3 apresentações da minha rede.",
    "Templates preenchidos junto com você: diagnóstico, plano de 90 dias e desenho da máquina de vendas.",
    "Roteiro do que enviar antes da primeira sessão, para a conversa já começar no assunto.",
    "Memo escrito depois de cada sessão.",
    "Uma sessão de revisão 30 dias depois do fim do Programa, à parte da garantia.",
  ],
  note: "Se você fizer a Sessão de Fronteira e seguir para o Programa, o valor da Sessão entra como abatimento.",
};

/** Applies to the Programa only: the diagnóstico is where the percentual comes from. */
export const mentoriaGarantia = {
  intro:
    "No Programa de 90 dias, o estudo de diagnóstico define um percentual de melhoria de eficiência para o seu caso. O número sai do seu diagnóstico, caso a caso.",
  promessa:
    "Se você implementar tudo conforme o plano e o percentual combinado não for atingido, faço até 4 sessões extras de 90 minutos, sem custo, nos 60 dias seguintes ao fim do Programa.",
  conversa: "Antes de qualquer proposta, a gente conversa. Se não houver encaixe, eu digo não.",
};

export const mentoriaVagas = [
  "O Programa abre em ciclos de 90 dias, com 4 vagas por ciclo. A Sessão de Fronteira fica aberta no intervalo, com até 4 sessões por mês. O Advisory tem 2 assentos ao mesmo tempo.",
  "Leio cada aplicação pessoalmente e respondo em até 2 dias úteis.",
];

export const mentoriaPreco =
  "Não publico preço. A faixa depende do tamanho da decisão e do que a sua empresa precisa. Você recebe o valor na conversa inicial, antes de qualquer compromisso.";
