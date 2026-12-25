import type { MetadataRoute } from "next";
import { SITE, navItems } from "@/lib/site";
import { posts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  // Static at build: pages count as modified at each deploy, posts and their downloads at publication.
  const built = new Date();
  return [
    ...["", ...navItems.map(item => item.href)].map(path => ({ url: SITE.url + path, lastModified: built })),
    ...posts.flatMap(post => [post.path, post.pdf, post.kit]
      .map(path => ({ url: SITE.url + path, lastModified: new Date(post.date + "T00:00:00-03:00") }))),
  ];
}
