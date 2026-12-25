import Image from "next/image";
import Link from "next/link";
import { author, StructuredData } from "@/components/structured-data";
import { TrackedLink } from "@/components/tracked-link";
import { post } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import styles from "../page.module.css";

export const metadata = pageMetadata(post.path, post.title, post.description, post);
const url = SITE.url + post.path;
const nodes = [
  {
    "@type": "BlogPosting", "@id": url + "#post", url, mainEntityOfPage: url,
    headline: post.title, description: post.description, inLanguage: SITE.locale,
    datePublished: post.date, author, publisher: author, image: SITE.url + post.image,
    isPartOf: { "@type": "Blog", url: SITE.url + "/blog" },
    hasPart: [
      { "@type": "Book", name: "Ventures na AWS", author, numberOfPages: 32,
        url: SITE.url + post.pdf, inLanguage: SITE.locale, encodingFormat: "application/pdf" },
      { "@type": "MediaObject", name: "Kit de deploy na AWS",
        contentUrl: SITE.url + post.kit, encodingFormat: "application/zip" },
    ],
  },
  {
    "@type": "BreadcrumbList",
    itemListElement: [["Início", SITE.url], ["Blog", SITE.url + "/blog"], [post.title, url]]
      .map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  },
];

export default function VenturesPage() {
  return (
    <main className={styles.main}>
      <StructuredData nodes={nodes} />
      <article>
        <header className={styles.feature}>
          <div>
            <p className="mono"><Link href="/blog">Blog</Link> / Infraestrutura</p>
            <h1>{post.title}</h1>
            <p className={styles.deck}>Quero pagar uma fatura só. Também quero que um erro no deploy de uma empresa não derrube a outra. Dá para ter as duas coisas.</p>
            <p className="mono"><Link href="/sobre">{SITE.name}</Link> · <time dateTime={post.date}>25 dez 2026</time></p>
            <a className="arrow-link" href="#downloads">Ir para os downloads</a>
          </div>
          <Image className={styles.cover} src={post.cover} alt="Capa do guia ilustrado Ventures na AWS" width={840} height={1185} unoptimized preload />
        </header>
        <div className={styles.prose}>
          <p>Imagine que amanhã você venda uma das suas empresas. Quanto tempo levaria para entregar ao comprador o controle da infraestrutura dela sem dar acesso a nenhum outro negócio seu?</p>
          <p>Se a resposta começa com “primeiro a gente teria que separar o banco”, você acabou de descobrir uma dívida de arquitetura. E nem precisa vender a empresa para pagar essa conta. Basta contratar um fornecedor que precise publicar uma API em produção.</p>
          <h2>Uma fatura, várias contas AWS</h2>
          <p>Eu separaria duas decisões que costumam andar juntas. Quem paga a infraestrutura? A holding. Quem pode mudar cada aplicação? A equipe responsável por ela.</p>
          <p>Com o <strong>AWS Organizations</strong>, a holding administra a organização e consolida a cobrança. Cada empresa ganha uma conta de produção. Pelo IAM Identity Center, cada pessoa entra com sua própria identidade e acessa as contas que recebeu permissão para operar.</p>
          <p>Também dá para centralizar os e-mails. Cada conta exige um endereço exclusivo. Se o provedor aceitar subendereços, <code>aws+a@example.com</code> e <code>aws+b@example.com</code> podem chegar à mesma caixa. Eu restringiria o acesso a essa caixa, porque ela participa da recuperação das contas.</p>
          <h2>Quando vale separar?</h2>
          <p>Dois protótipos descartáveis, com dados fictícios e a mesma equipe, podem dividir um laboratório. Eu criaria outra conta antes de dar a um time autonomia para apagar e recriar recursos que ficam ao lado da produção de outro negócio.</p>
          <p>Meu teste é simples. Se a equipe A perder acesso à AWS hoje, a equipe B ainda consegue publicar, restaurar um backup e atender seus clientes? Faça a pergunta também para o DNS, as chaves de criptografia e o repositório de código. Uma conta separada resolve só parte do problema.</p>
          <h2>Onde o GitHub Actions entra</h2>
          <p>No exemplo do guia, o GitHub Actions pede um token de identidade via OpenID Connect (OIDC). A AWS confere a origem e, se o repositório e a branch coincidirem com a política de confiança, emite credenciais temporárias. A role permite atualizar, consultar a configuração e invocar uma única função Lambda.</p>
          <p>Gosto de um detalhe desse exemplo. O workflow coloca o identificador do commit dentro do pacote. Depois do deploy, ele invoca a função e compara a resposta com o commit enviado. Uma versão antiga pode responder HTTP 200 e ainda assim reprovar no teste.</p>
          <section className={styles.resources} id="downloads">
            <h2>Ventures na AWS</h2>
            <p>Escrevi um guia ilustrado de 32 páginas que começa na criação da conta da holding e termina com o primeiro deploy, o diagnóstico de falhas e a reversão. O kit inclui os dois workflows, as políticas IAM, a função em Node.js e um README.</p>
            <TrackedLink href={post.pdf} download event="material_download"
              properties={{ material: "ventures-na-aws-pdf", file: post.pdf, format: "pdf", location: "downloads" }}>
              Baixar o guia ilustrado <span className="mono">PDF ↓</span>
            </TrackedLink>
            <TrackedLink href={post.kit} download event="material_download"
              properties={{ material: "kit-deploy-aws-zip", file: post.kit, format: "zip", location: "downloads" }}>
              Baixar o kit de implementação <span className="mono">ZIP ↓</span>
            </TrackedLink>
            <p>Comece em uma conta de laboratório. Abra o README, preserve a pasta oculta <code>.github</code> e confira o ID da conta e o campo <code>sub</code> antes de aplicar as políticas. A execução pode gerar cobranças.</p>
          </section>
          <p className={styles.refs}>Para aprofundar, veja as recomendações da AWS sobre <a href="https://docs.aws.amazon.com/wellarchitected/latest/framework/sec_securely_operate_multi_accounts.html">isolamento por conta</a> e a documentação do GitHub sobre <a href="https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws">OIDC na AWS</a>.</p>
        </div>
      </article>
    </main>
  );
}
