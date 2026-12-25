import { SITE, aboutIntro, contactLinks, manifestoPrinciples, projects, trajectory } from "@/lib/site";
import { posts } from "@/lib/blog";
import { books } from "@/lib/books";
import * as m from "@/lib/mentoria";
import { press } from "@/lib/press";
import { setup } from "@/lib/setup";

export const dynamic = "force-static";

const list = (lines: string[]) => lines.map(line => `- ${line}`).join("\n");
const section = (title: string, ...parts: string[]) => `## ${title}\n\n${parts.join("\n\n")}`;

export function GET() {
  const doc = [
    `# ${SITE.name}\n\n> ${SITE.description}\n\nSite: ${SITE.url}\nResumo: ${SITE.url}/llms.txt`,

    section("Sobre",
      aboutIntro.join("\n\n"),
      "Trajetória:\n" + list(trajectory.map(t => (t.detail ? `${t.label} (${t.detail})` : t.label))),
      "### Manifesto\n\n" + manifestoPrinciples.map(p => `**${p.title}.** ${p.body}`).join("\n\n"),
    ),

    section("Empresas", list(projects.map(p => `[${p.name}](${p.href}): ${p.line}`))),

    section(`Livros (${SITE.url}/livros)`, list(books.map(b => `**${b.title}**, de ${b.author}. ${b.note} [Comprar](${b.href})`))),

    section(`Setup (${SITE.url}/setup)`, ...setup.map(c =>
      `### ${c.title}\n\n` + list(c.items.map(i => `${i.href ? `[${i.name}](${i.href})` : i.name}: ${i.note}`)))),

    section(`Mentoria (${SITE.url}/mentoria)`,
      `**${m.mentoriaMeta.title}.** ${m.mentoriaMeta.description}`,
      `### Para quem\n\n${m.mentoriaParaQuem.intro}\n\n${list(m.mentoriaParaQuem.situacoes)}`,
      `### O que você leva\n\n${m.mentoriaResultado.join("\n\n")}`,
      `### Como funciona\n\n${m.mentoriaPassos.map((p, i) => `${i + 1}. ${p}`).join("\n")}`,
      "### Formatos\n\n" + m.mentoriaTiers.map(t => [
        `**${t.name}.** ${t.lead}`,
        ...(t.items ?? []).map(i => `- ${i}`),
        ...(t.groups ?? []).flatMap(g => [g.title, ...g.items.map(i => `- ${i}`)]),
        ...(t.note ? [t.note] : []),
      ].join("\n")).join("\n\n"),
      `### Garantia\n\n${m.mentoriaGarantia.intro} ${m.mentoriaGarantia.promessa}`,
      `### Vagas e preço\n\n${m.mentoriaVagas.join(" ")} ${m.mentoriaPreco}`,
    ),

    section(`Na mídia (${SITE.url}/na-midia)`,
      list(press.map(p => `${p.date}, ${p.outlet}${p.sponsored ? " (conteúdo de marca)" : ""}: [${p.title}](${p.href})`))),

    section("Blog", ...posts.map(post => [
      `### [${post.title}](${SITE.url}${post.path})`,
      `Publicado em ${post.date}. ${post.description}`,
      // Article h2s become h4s so they nest under the post title.
      ...post.body.map(block => block.replace(/^## /, "#### ")),
      `Downloads:\n${list([`[Guia ilustrado em PDF](${SITE.url}${post.pdf})`, `[Kit de implementação em ZIP](${SITE.url}${post.kit})`])}`,
    ].join("\n\n"))),

    section("Contato", `E-mail: ${SITE.email}`, list(contactLinks.filter(l => l.external).map(l => `[${l.label}](${l.href})`))),
  ];
  return new Response(doc.join("\n\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
