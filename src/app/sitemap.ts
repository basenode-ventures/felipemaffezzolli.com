import type { MetadataRoute } from "next";
import { SITE, navItems } from "@/lib/site";
import { post } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...navItems.map(item => item.href), post.path, post.pdf]
    .map(path => ({ url: SITE.url + path }));
}
