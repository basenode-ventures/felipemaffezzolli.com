import Image from "next/image";
import type { Photo } from "@/lib/photos";
import styles from "./page-frame.module.css";

type PageFrameProps = {
  title: string;
  lead?: string;
  /** Short mono line above the title. */
  kicker?: string;
  photo?: Photo;
  children: React.ReactNode;
};

export function PageFrame({ title, lead, kicker, photo, children }: PageFrameProps) {
  return (
    <main className={styles.main}>
      <header className={`${styles.header} ${photo ? styles.withPhoto : ""}`}>
        <div className={styles.text}>
          {kicker ? <p className={`mono ${styles.kicker}`}>{kicker}</p> : null}
          <h1 className={styles.title}>{title}</h1>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
        </div>
        {photo ? (
          <div className={styles.photo}>
            <Image
              src={photo.src}
              alt={photo.alt}
              placeholder="blur"
              preload
              sizes="(max-width: 900px) 100vw, 40vw"
              style={{ objectPosition: photo.focus }}
              className={styles.img}
            />
          </div>
        ) : null}
      </header>
      {children}
    </main>
  );
}
