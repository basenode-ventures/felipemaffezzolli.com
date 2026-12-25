import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export function pageMetadata(path: string, title: string, description: string, article?: {
  date: string;
  image: string;
}): Metadata {
  const images = [{ url: article?.image ?? "/opengraph-image", width: 1200, height: 630, alt: article ? title : SITE.name }];
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/feed.xml" } },
    openGraph: {
      ...(article ? { type: "article", publishedTime: article.date, authors: [SITE.url + "/sobre"] } : { type: "website" }),
      title, description, url: path, siteName: SITE.name, locale: "pt_BR", images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
