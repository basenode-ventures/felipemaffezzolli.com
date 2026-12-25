import { amazonSearch } from "./format";

export type SetupItem = {
  name: string;
  note: string;
  /** Where to buy or get it. Swap for an affiliate URL later. */
  href?: string;
  /** Product shot or app icon in public/images/setup, only where one exists. */
  image?: { src: string; width: number; height: number; icon?: boolean };
};

export type SetupCategory = {
  title: string;
  items: SetupItem[];
};

const img = (name: string, width: number, height: number) => ({
  src: `/images/setup/${name}.webp`,
  width,
  height,
});

/** App icons are square and carry their own background. */
const icon = (name: string) => ({ ...img(name, 640, 640), icon: true });

export const setup: SetupCategory[] = [
  {
    title: "Mesa e trabalho",
    items: [
      {
        name: 'MacBook Pro 14" M3 Pro, 18 GB (2023)',
        note: "Leve para levar a qualquer lugar, rápido o bastante para eu esquecer dele.",
        href: amazonSearch("MacBook Pro 14"),
        image: img("macbook-pro", 640, 386),
      },
      {
        name: "Dois Apple displays",
        note: "Duas telas iguais, texto nítido o dia inteiro.",
        href: amazonSearch("Apple Studio Display"),
        image: img("studio-display", 640, 546),
      },
      {
        name: "Cadeira Herman Miller Aeron preta",
        note: "O que mais importa na mesa é onde eu sento.",
        href: amazonSearch("Herman Miller Aeron"),
        image: img("aeron", 447, 640),
      },
      {
        name: "Logitech MX Master 3S",
        note: "A rolagem livre me faz falta em qualquer outro mouse.",
        href: amazonSearch("Logitech MX Master 3S"),
        image: img("mx-master-3s", 640, 363),
      },
      {
        name: "Teclado Logitech MX Mechanical (Master Series), tactile quiet, grafite",
        note: "Mecânico sem o barulho. Bom para escrever o dia todo.",
        href: amazonSearch("Logitech MX Mechanical tactile quiet"),
        image: img("mx-mechanical", 640, 146),
      },
    ],
  },
  {
    title: "Câmera e criação",
    items: [
      {
        name: "iPhone 17 Pro Max",
        note: "A câmera que está sempre comigo.",
        href: amazonSearch("iPhone 17 Pro Max"),
        image: img("iphone-17-pro-max", 497, 640),
      },
      {
        name: "DJI Osmo Pocket 4P",
        note: "Pequena e estabilizada. Vai em qualquer viagem.",
        href: amazonSearch("DJI Osmo Pocket"),
        image: img("osmo-pocket-4p", 192, 573),
      },
      {
        name: "Insta360",
        note: "Gravo tudo em volta e escolho o enquadramento depois.",
        href: amazonSearch("Insta360"),
        image: img("insta360", 240, 640),
      },
      {
        name: "Drone DJI Neo 2",
        note: "Pequeno o bastante para levar sem pensar.",
        href: amazonSearch("DJI Neo 2"),
        image: img("dji-neo-2", 640, 253),
      },
      {
        name: "Tripé Ulanzi",
        note: "Simples, leve, resolve.",
        href: amazonSearch("tripé Ulanzi"),
        image: img("ulanzi-tripod", 561, 640),
      },
    ],
  },
  {
    title: "Áudio",
    items: [
      {
        name: "AirPods Max",
        note: "Para quando preciso de silêncio e foco.",
        href: amazonSearch("AirPods Max"),
        image: img("airpods-max", 640, 476),
      },
      {
        name: "AirPods Pro 2",
        note: "Os que ficam no bolso.",
        href: amazonSearch("AirPods Pro 2"),
        image: img("airpods-pro-2", 520, 640),
      },
      {
        name: "Caixa de som Marshall",
        note: "Som cheio, e bonita parada na estante.",
        href: amazonSearch("caixa de som Marshall"),
        image: img("marshall", 563, 640),
      },
      {
        name: "HomePod",
        note: "Música pela casa, sem fios.",
        href: amazonSearch("Apple HomePod"),
        image: img("homepod", 469, 640),
      },
      {
        name: "Alexa (Amazon Echo)",
        note: "Timers, luzes e lembretes por voz.",
        href: amazonSearch("Amazon Echo"),
        image: img("amazon-echo", 618, 640),
      },
    ],
  },
  {
    title: "Software e IA",
    items: [
      {
        name: "Claude e Claude Code",
        note: "Para pensar junto, escrever e programar.",
        href: "https://claude.ai",
        image: icon("claude"),
      },
      {
        name: "Cursor",
        note: "Meu editor, com IA no meio do fluxo.",
        href: "https://cursor.com",
        image: icon("cursor"),
      },
      {
        name: "Grok Bot",
        note: "Agentes que cuidam da rotina enquanto eu trabalho.",
        image: icon("grok"),
        href: "https://grok.com",
      },
      {
        name: "Codex",
        note: "Mais um par de mãos para tarefas de código.",
        href: "https://openai.com/codex",
        image: icon("codex"),
      },
      {
        name: "T3 Code",
        note: "Uma interface enxuta para trabalhar com agentes de código.",
        image: icon("t3-code"),
        href: "https://t3.codes",
      },
      {
        name: "Hermes",
        note: "Para experimentar agentes que rodam do meu jeito.",
        image: icon("hermes"),
        href: "https://hermes-agent.nousresearch.com",
      },
      {
        name: "Raycast",
        note: "Abro qualquer coisa sem tirar a mão do teclado.",
        href: "https://www.raycast.com",
        image: icon("raycast"),
      },
      {
        name: "ClickUp",
        note: "Onde ficam tarefas, notas e documentos.",
        href: "https://clickup.com",
        image: icon("clickup"),
      },
      {
        name: "Slack",
        note: "A conversa de trabalho com o time.",
        href: "https://slack.com",
        image: icon("slack"),
      },
      {
        name: "Beeper",
        note: "Todas as conversas num app só.",
        href: "https://www.beeper.com",
        image: icon("beeper"),
      },
      {
        name: "Paper",
        note: "Design com cara de código, para prototipar rápido.",
        href: "https://paper.design",
        image: icon("paper"),
      },
      {
        name: "Figma",
        note: "Onde o time desenha e revisa interfaces.",
        href: "https://www.figma.com",
        image: icon("figma"),
      },
      {
        name: "Proton VPN",
        note: "Conexão privada em qualquer rede, ainda mais em viagem.",
        href: "https://protonvpn.com",
        image: icon("proton-vpn"),
      },
      {
        name: "Chrome",
        note: "O navegador de sempre.",
        href: "https://www.google.com/chrome",
        image: icon("chrome"),
      },
    ],
  },
  {
    title: "Viagem e dia a dia",
    items: [
      {
        name: "Apple Watch Ultra 3",
        note: "Bateria que dura e tela que se lê no sol.",
        href: amazonSearch("Apple Watch Ultra 3"),
        image: img("apple-watch-ultra-3", 640, 640),
      },
      {
        name: "Mochila Tumi Hamden Roll Top",
        note: "Discreta, e o notebook cabe.",
        href: amazonSearch("Tumi Hamden Roll Top"),
        image: img("tumi-hamden-roll-top", 458, 640),
      },
      {
        name: "Bolsa de couro preta Tumi",
        note: "Para os dias sem mochila.",
        href: amazonSearch("Tumi bolsa couro"),
      },
      {
        name: "Ray-Ban Meta",
        note: "Foto e música sem tirar o celular do bolso.",
        href: amazonSearch("Ray-Ban Meta"),
        image: img("ray-ban-meta", 640, 288),
      },
      {
        name: "Persol",
        note: "Um clássico que não sai de moda.",
        href: amazonSearch("óculos Persol"),
        image: img("persol", 640, 389),
      },
      {
        name: "Kindle",
        note: "Todos os livros num lugar só.",
        href: amazonSearch("Kindle"),
        image: img("kindle", 628, 640),
      },
      {
        name: "Plaud",
        note: "Grava e transcreve reuniões sem eu precisar lembrar disso.",
        href: amazonSearch("Plaud Note"),
        image: img("plaud", 404, 640),
      },
      {
        name: "iPad",
        note: "Para ler, anotar e rabiscar ideias.",
        href: amazonSearch("iPad"),
        image: img("ipad", 565, 640),
      },
    ],
  },
  {
    title: "Saúde",
    items: [
      {
        name: "APX AirFlux",
        note: "Dilatador nasal externo para melhorar a respiração.",
        href: "https://apx.com.br/products/airflux",
        image: img("apx-airflux", 479, 640),
      },
      {
        name: "APX CloudTape",
        note: "Fita bucal para dormir estimulando a respiração nasal.",
        href: "https://apx.com.br/products/cloudtape",
        image: img("apx-cloudtape", 475, 640),
      },
      {
        name: "LIQUIDZ",
        note: "Eletrólitos em pó sem açúcar para misturar na água.",
        href: "https://www.liquidz.com.br/",
        image: img("liquidz", 640, 603),
      },
      {
        name: "WHOOP Life",
        note: "Pulseira sem tela para acompanhar sono, esforço e recuperação.",
        href: "https://www.whoop.com/us/en/",
        image: img("whoop-life", 565, 640),
      },
      {
        name: "SmartGym",
        note: "App de treino para iPhone e Apple Watch.",
        href: "https://smartgymapp.com/",
        image: icon("smartgym"),
      },
      {
        name: "MyFitnessPal",
        note: "App para registrar alimentação, calorias e macros.",
        href: "https://www.myfitnesspal.com/",
        image: icon("myfitnesspal"),
      },
      {
        name: "HidrateSpark PRO 2",
        note: "Garrafa inteligente que registra o consumo de água.",
        href: "https://hidratespark.com/",
        image: img("hidratespark", 177, 640),
      },
      {
        name: "Dreamlight 4S Pro",
        note: "Máscara de sono com bloqueio total de luz.",
        href: "https://www.dreamlight.tech/",
        image: img("dreamlight-4s-pro", 640, 259),
      },
    ],
  },
];
