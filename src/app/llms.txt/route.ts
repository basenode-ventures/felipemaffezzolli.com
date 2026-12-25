import { SITE, aboutIntro, contactLinks, navItems, projects } from "@/lib/site";
import { posts } from "@/lib/blog";
import { books } from "@/lib/books";
import { mentoriaMeta, mentoriaTiers } from "@/lib/mentoria";
import { press } from "@/lib/press";
import { setup } from "@/lib/setup";

export const dynamic = "force-static";

const list = (lines: string[]) => lines.map(line => `- ${line}`).join("\n");

export function GET() {
  return new Response(`# ${SITE.name}

> ${SITE.description}

Versão completa, com o texto dos artigos: [llms-full.txt](${SITE.url}/llms-full.txt)

## Sobre
${aboutIntro.join(" ")}
- [Sobre](${SITE.url}/sobre)

## Empresas
${list(projects.map(p => `[${p.name}](${p.href}): ${p.line}`))}

## Livros
[${books.length} livros recomendados](${SITE.url}/livros):
${list(books.map(b => `${b.title}, de ${b.author}`))}

## Setup
[O que uso para trabalhar, criar, viajar e cuidar da saúde](${SITE.url}/setup):
${list(setup.map(c => `${c.title}: ${c.items.length} itens`))}

## Mentoria
[${mentoriaMeta.title}](${SITE.url}/mentoria): ${mentoriaMeta.description}
${list(mentoriaTiers.map(t => `${t.name}: ${t.lead}`))}

## Na mídia
[${press.length} publicações](${SITE.url}/na-midia):
${list(press.map(p => `[${p.title}](${p.href}), ${p.outlet}, ${p.date}`))}

## Blog
${posts.map(post => list([
    `[${post.title}](${SITE.url}${post.path}) (${post.date}): ${post.description}`,
    `[Guia ilustrado em PDF](${SITE.url}${post.pdf})`,
    `[Kit de implementação em ZIP](${SITE.url}${post.kit})`,
  ])).join("\n")}

## Contato
- E-mail: ${SITE.email}
${list(contactLinks.filter(l => l.external).map(l => `[${l.label}](${l.href})`))}

## Site
- [Início](${SITE.url}/)
${list(navItems.map(item => `[${item.label}](${SITE.url}${item.href})`))}
- [RSS](${SITE.url}/feed.xml)
- [Sitemap](${SITE.url}/sitemap.xml)
- [Versão completa](${SITE.url}/llms-full.txt)
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
