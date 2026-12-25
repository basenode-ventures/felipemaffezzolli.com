import { SITE, navItems } from "@/lib/site";
import { post } from "@/lib/blog";

export const dynamic = "force-static";

export function GET() {
  return new Response(`# ${SITE.name}

> ${SITE.description}

## Artigos e materiais
- [${post.title}](${SITE.url}${post.path}): ${post.description}
- [Ventures na AWS, guia ilustrado em PDF](${SITE.url}${post.pdf})
- [Kit de implementação em ZIP](${SITE.url}${post.kit})

## Site
- [Início](${SITE.url}/)
${navItems.map(item => `- [${item.label}](${SITE.url}${item.href})`).join("\n")}
- [RSS](${SITE.url}/feed.xml)
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
