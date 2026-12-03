export type SetupItem = {
  name: string;
  note: string;
  /** Product image in public/images/setup, only where one exists. */
  image?: { src: string; width: number; height: number };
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

export const setup: SetupCategory[] = [
  {
    title: "Mesa e trabalho",
    items: [
      {
        name: 'MacBook Pro 14" M3 Pro, 18 GB (2023)',
        note: "Leve para levar a qualquer lugar, rápido o bastante para eu esquecer dele.",
        image: img("macbook-pro", 640, 386),
      },
      {
        name: "Dois Apple displays",
        note: "Duas telas iguais, texto nítido o dia inteiro.",
        image: img("studio-display", 640, 546),
      },
      {
        name: "Cadeira Herman Miller Aeron preta",
        note: "O que mais importa na mesa é onde eu sento.",
        image: img("aeron", 447, 640),
      },
      {
        name: "Logitech MX Master 3S",
        note: "A rolagem livre me faz falta em qualquer outro mouse.",
      },
      {
        name: "Teclado Logitech MX Mechanical (Master Series), tactile quiet, grafite",
        note: "Mecânico sem o barulho. Bom para escrever o dia todo.",
      },
    ],
  },
  {
    title: "Câmera e criação",
    items: [
      { name: "iPhone 17 Pro Max", note: "A câmera que está sempre comigo." },
      {
        name: "DJI Osmo Pocket 4P",
        note: "Pequena e estabilizada. Vai em qualquer viagem.",
        image: img("osmo-pocket-4p", 192, 573),
      },
      { name: "Insta360", note: "Gravo tudo em volta e escolho o enquadramento depois." },
      { name: "Drone DJI Neo 2", note: "Pequeno o bastante para levar sem pensar." },
      { name: "Tripé Ulanzi", note: "Simples, leve, resolve." },
    ],
  },
  {
    title: "Áudio",
    items: [
      {
        name: "AirPods Max",
        note: "Para quando preciso de silêncio e foco.",
        image: img("airpods-max", 640, 476),
      },
      {
        name: "AirPods Pro 2",
        note: "Os que ficam no bolso.",
        image: img("airpods-pro-2", 520, 640),
      },
      {
        name: "Caixa de som Marshall",
        note: "Som cheio, e bonita parada na estante.",
        image: img("marshall", 563, 640),
      },
      { name: "HomePod", note: "Música pela casa, sem fios." },
      { name: "Alexa (Amazon Echo)", note: "Timers, luzes e lembretes por voz." },
    ],
  },
  {
    title: "Software e IA",
    items: [
      { name: "Claude e Claude Code", note: "Para pensar junto, escrever e programar." },
      { name: "Cursor", note: "Meu editor, com IA no meio do fluxo." },
      { name: "Grok Bot", note: "Agentes que cuidam da rotina enquanto eu trabalho." },
      { name: "Codex", note: "Mais um par de mãos para tarefas de código." },
      { name: "T3 Code", note: "Uma interface enxuta para trabalhar com agentes de código." },
      { name: "Hermes", note: "Para experimentar agentes que rodam do meu jeito." },
      { name: "Raycast", note: "Abro qualquer coisa sem tirar a mão do teclado." },
      { name: "Notion", note: "Onde ficam notas e documentos." },
      { name: "Chrome", note: "O navegador de sempre." },
    ],
  },
  {
    title: "Viagem e dia a dia",
    items: [
      { name: "Apple Watch Ultra 3", note: "Bateria que dura e tela que se lê no sol." },
      { name: "Mochila Tumi Foldsack", note: "Discreta, e o notebook cabe." },
      { name: "Bolsa de couro preta Tumi", note: "Para os dias sem mochila." },
      { name: "Ray-Ban Meta", note: "Foto e música sem tirar o celular do bolso." },
      { name: "Persol", note: "Um clássico que não sai de moda." },
      { name: "Kindle", note: "Todos os livros num lugar só." },
      {
        name: "iPad",
        note: "Para ler, anotar e rabiscar ideias.",
        image: img("ipad", 565, 640),
      },
    ],
  },
  {
    title: "Leitura",
    items: [
      { name: '"Elon Musk" (Walter Isaacson)', note: "Uma biografia sobre engenharia, risco e ritmo." },
      { name: '"De Zero a Um" (Peter Thiel)', note: "Sobre construir o que ainda não existe." },
      { name: '"Princípios" (Ray Dalio)', note: "Decidir com método, e escrever o método." },
      { name: '"Sapiens" (Yuval Noah Harari)', note: "Uma visão longa de como chegamos aqui." },
      {
        name: '"O Almanaque de Naval Ravikant" (Eric Jorgenson)',
        note: "Riqueza e felicidade, em frases curtas.",
      },
      { name: '"Paixão por Vencer" (Jack Welch)', note: "Gestão sem rodeios." },
      { name: '"A Startup Enxuta" (Eric Ries)', note: "Testar antes de construir demais." },
      { name: '"Sonho Grande" (Cristiane Correa)', note: "Cultura e meritocracia, numa história brasileira." },
    ],
  },
];
