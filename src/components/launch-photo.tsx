import styles from "./launch-photo.module.css";

const base = "/images/photos/falcon9-launch";
const srcSet = (ext: string) => `${base}-800.${ext} 450w, ${base}-2000.${ext} 1125w`;

/** Full-bleed atmosphere between sections. Below the fold, so lazy. */
export function LaunchPhoto() {
  return (
    <figure className={styles.figure}>
      <picture>
        <source type="image/avif" srcSet={srcSet("avif")} sizes="100vw" />
        <source type="image/webp" srcSet={srcSet("webp")} sizes="100vw" />
        <img
          className={styles.img}
          src={`${base}-800.jpg`}
          srcSet={srcSet("jpg")}
          sizes="100vw"
          width={1125}
          height={2000}
          alt="Lançamento de foguete visto do mar, com a fumaça se abrindo sobre a vegetação"
          loading="lazy"
          decoding="async"
        />
      </picture>
    </figure>
  );
}
