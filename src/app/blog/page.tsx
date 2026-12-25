import Image from "next/image";
import Link from "next/link";
import { StructuredData, author } from "@/components/structured-data";
import { post } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata("/blog", "Blog de tecnologia e negócios",
  "Artigos e guias de Felipe Maffezzolli sobre arquitetura de software, infraestrutura e decisões de quem cria empresas de tecnologia.");

export default function BlogPage() {
  return (
    <main className={styles.main}>
      <StructuredData nodes={[{
        "@type": "Blog", name: "Blog de Felipe Maffezzolli", url: SITE.url + "/blog",
        inLanguage: SITE.locale, author,
        blogPost: [{ "@type": "BlogPosting", "@id": SITE.url + post.path + "#post",
          url: SITE.url + post.path, headline: post.title, datePublished: post.date, author }],
      }]} />
      <header className={styles.mast}>
        <h1>Blog</h1>
        <a href="/feed.xml" className="arrow-link">RSS</a>
      </header>
      <article>
        <Link className={styles.feature} href={post.path}>
          <div>
            <p className="mono"><time dateTime={post.date}>25 dez 2026</time> · Infraestrutura</p>
            <h2>{post.title}</h2>
            <p className={styles.deck}>{post.description}</p>
            <span className="arrow-link">Ler artigo</span>
          </div>
          <Image className={styles.cover} src={post.cover} alt="" width={840} height={1185} unoptimized />
        </Link>
      </article>
    </main>
  );
}
