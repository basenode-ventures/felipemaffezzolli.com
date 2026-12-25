import { SITE } from "@/lib/site";
import { posts } from "@/lib/blog";

export const dynamic = "force-static";

export function GET() {
  const items = posts.map(post => {
    const url = SITE.url + post.path;
    return `<item>
<title><![CDATA[${post.title}]]></title>
<link>${url}</link>
<guid>${url}</guid>
<pubDate>${new Date(post.date + "T00:00:00-03:00").toUTCString()}</pubDate>
<description><![CDATA[${post.description}]]></description>
</item>`;
  }).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Blog de ${SITE.name}</title>
<link>${SITE.url}/blog</link>
<atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml"/>
<description>Arquitetura de software, tecnologia e negócios.</description>
<language>pt-BR</language>
${items}
</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
