import { post } from "@/lib/blog";
import Image from "next/image";
import Link from "next/link";
import { PressList } from "@/components/press-list";
import { Projects } from "@/components/projects";
import { Section } from "@/components/section";
import { mentoriaHomeLine, mentoriaTiers } from "@/lib/mentoria";
import { photos } from "@/lib/photos";
import { homePress } from "@/lib/press";
import { heroLine, manifestoPrinciples } from "@/lib/site";
import styles from "./home-page.module.css";

const sphere = manifestoPrinciples.find((p) => p.formula);

export function HomePage() {
  const { stage, frontInFloripa } = photos;

  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <div className={styles.heroPhoto}>
          <Image
            src={stage.src}
            alt={stage.alt}
            placeholder="blur"
            preload
            sizes="(max-width: 900px) 100vw, 48vw"
            style={{ objectPosition: stage.focus }}
            className={styles.heroImg}
          />
        </div>
        <h1 className={styles.name}>
          <span>Felipe</span> <span>Maffezzolli</span>
        </h1>
        <div className={styles.byline}>
          <p className={styles.line}>{heroLine}</p>
          <a href="#empresas" className="arrow-link">
            Empresas
          </a>
        </div>
      </header>

      <Section index="01" title="Empresas" id="empresas">
        <Projects />
      </Section>

      <figure className={`reveal ${styles.stage}`}>
        <Image
          src={frontInFloripa.src}
          alt={frontInFloripa.alt}
          placeholder="blur"
          sizes="100vw"
          quality={90}
          style={{ objectPosition: frontInFloripa.focus }}
          className={styles.stageImg}
        />
        <figcaption className={`mono ${styles.caption}`}>{frontInFloripa.caption}</figcaption>
      </figure>

      <Section index="02" title="Na mídia">
        <PressList items={homePress} showSponsored={false} />
        <Link href="/na-midia" className={`arrow-link ${styles.more}`}>
          Todas as publicações
        </Link>
      </Section>

      {sphere ? (
        <Section index="03" title="Manifesto">
          <div className={`reveal ${styles.sphere}`}>
            <p className={styles.formula}>{sphere.formula}</p>
            <p className={styles.statement}>{sphere.body}</p>
            <Link href="/sobre#manifesto" className="arrow-link">
              Ler o manifesto
            </Link>
          </div>
        </Section>
      ) : null}

      <Section index="04" title="Mentoria">
        <p className={`reveal ${styles.statement}`}>{mentoriaHomeLine}</p>
        <ul className={`mono ${styles.formats}`}>
          {mentoriaTiers.map((tier) => (
            <li key={tier.name}>{tier.name}</li>
          ))}
        </ul>
        <Link href="/mentoria" className="arrow-link">
          Conhecer a mentoria
        </Link>
      </Section>
      <Section index="05" title="Blog">
        <p className={styles.statement}><Link href={post.path}>{post.title}</Link></p>
        <Link href={post.path} className="arrow-link">Ler o artigo e baixar o guia</Link>
      </Section>
    </main>
  );
}
