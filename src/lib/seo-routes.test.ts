import { describe, expect, it } from "vitest";
import { GET as llms } from "@/app/llms.txt/route";
import { GET as llmsFull } from "@/app/llms-full.txt/route";
import sitemap from "@/app/sitemap";
import { posts } from "./blog";
import { books } from "./books";
import { press } from "./press";
import { setup } from "./setup";
import { SITE } from "./site";

describe("/llms.txt", () => {
  it("summarizes every section, both downloads and points to the full version", async () => {
    const res = llms();
    expect(res.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
    const text = await res.text();
    for (const heading of ["Sobre", "Empresas", "Livros", "Setup", "Mentoria", "Na mídia", "Blog", "Contato"]) {
      expect(text).toContain(`## ${heading}\n`);
    }
    for (const book of books) expect(text).toContain(book.title);
    for (const c of setup) expect(text).toContain(`${c.title}: ${c.items.length} itens`);
    expect(text).toContain(SITE.url + "/downloads/Ventures-na-AWS-Ilustrado.pdf");
    expect(text).toContain(SITE.url + "/downloads/Kit-Deploy-AWS.zip");
    expect(text).toContain("contato@felipemaffezzolli.com");
    expect(text).toContain("https://www.linkedin.com/in/felipe-santana-maffezzolli/");
    expect(text).toContain(SITE.url + "/llms-full.txt");
  });
});

describe("/llms-full.txt", () => {
  it("carries notes, every setup item, press and the full article text", async () => {
    const res = llmsFull();
    expect(res.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
    const text = await res.text();
    for (const book of books) expect(text).toContain(book.note);
    for (const item of setup.flatMap((c) => c.items)) expect(text).toContain(item.name);
    for (const p of press) expect(text).toContain(p.href);
    for (const post of posts) {
      for (const block of post.body) expect(text).toContain(block.replace(/^## /, ""));
    }
    expect(text).toContain("Sessão de Fronteira");
    expect(text).toContain(SITE.url + "/downloads/Kit-Deploy-AWS.zip");
  });
});

describe("/sitemap.xml", () => {
  it("lists pages, posts and both downloads with lastModified", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    for (const path of ["", "/livros", "/setup", "/blog/ventures-na-aws", "/downloads/Ventures-na-AWS-Ilustrado.pdf", "/downloads/Kit-Deploy-AWS.zip"]) {
      expect(urls).toContain(SITE.url + path);
    }
    for (const e of entries) expect(e.lastModified).toBeInstanceOf(Date);
  });
});
