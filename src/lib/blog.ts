/** Newest first. Sitemap, RSS and llms*.txt iterate this list. */
export const posts = [
  {
    title: "Como organizar várias empresas na AWS",
    path: "/blog/ventures-na-aws",
    date: "2026-12-25",
    description: "Como usar AWS Organizations para centralizar a cobrança e separar os deploys por empresa. Guia ilustrado e kit com GitHub Actions, OIDC e Lambda.",
    cover: "/images/blog/ventures-na-aws.png",
    image: "/images/blog/ventures-na-aws-social.png",
    pdf: "/downloads/Ventures-na-AWS-Ilustrado.pdf",
    kit: "/downloads/Kit-Deploy-AWS.zip",
    // Plain text of the article for /llms-full.txt; "## " marks an h2. e2e checks it matches the page.
    body: [
      "Imagine que amanhã você venda uma das suas empresas. Quanto tempo levaria para entregar ao comprador o controle da infraestrutura dela sem dar acesso a nenhum outro negócio seu?",
      "Se a resposta começa com “primeiro a gente teria que separar o banco”, você acabou de descobrir uma dívida de arquitetura. E nem precisa vender a empresa para pagar essa conta. Basta contratar um fornecedor que precise publicar uma API em produção.",
      "## Uma fatura, várias contas AWS",
      "Eu separaria duas decisões que costumam andar juntas. Quem paga a infraestrutura? A holding. Quem pode mudar cada aplicação? A equipe responsável por ela.",
      "Com o AWS Organizations, a holding administra a organização e consolida a cobrança. Cada empresa ganha uma conta de produção. Pelo IAM Identity Center, cada pessoa entra com sua própria identidade e acessa as contas que recebeu permissão para operar.",
      "Também dá para centralizar os e-mails. Cada conta exige um endereço exclusivo. Se o provedor aceitar subendereços, aws+a@example.com e aws+b@example.com podem chegar à mesma caixa. Eu restringiria o acesso a essa caixa, porque ela participa da recuperação das contas.",
      "## Quando vale separar?",
      "Dois protótipos descartáveis, com dados fictícios e a mesma equipe, podem dividir um laboratório. Eu criaria outra conta antes de dar a um time autonomia para apagar e recriar recursos que ficam ao lado da produção de outro negócio.",
      "Meu teste é simples. Se a equipe A perder acesso à AWS hoje, a equipe B ainda consegue publicar, restaurar um backup e atender seus clientes? Faça a pergunta também para o DNS, as chaves de criptografia e o repositório de código. Uma conta separada resolve só parte do problema.",
      "## Onde o GitHub Actions entra",
      "No exemplo do guia, o GitHub Actions pede um token de identidade via OpenID Connect (OIDC). A AWS confere a origem e, se o repositório e a branch coincidirem com a política de confiança, emite credenciais temporárias. A role permite atualizar, consultar a configuração e invocar uma única função Lambda.",
      "Gosto de um detalhe desse exemplo. O workflow coloca o identificador do commit dentro do pacote. Depois do deploy, ele invoca a função e compara a resposta com o commit enviado. Uma versão antiga pode responder HTTP 200 e ainda assim reprovar no teste.",
      "## Ventures na AWS",
      "Escrevi um guia ilustrado de 32 páginas que começa na criação da conta da holding e termina com o primeiro deploy, o diagnóstico de falhas e a reversão. O kit inclui os dois workflows, as políticas IAM, a função em Node.js e um README.",
      "Comece em uma conta de laboratório. Abra o README, preserve a pasta oculta .github e confira o ID da conta e o campo sub antes de aplicar as políticas. A execução pode gerar cobranças.",
      "Para aprofundar, veja as recomendações da AWS sobre isolamento por conta e a documentação do GitHub sobre OIDC na AWS.",
    ],
  },
];

/** The featured (latest) post. */
export const post = posts[0];
