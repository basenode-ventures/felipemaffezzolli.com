import { PORTRAIT } from "@/lib/site";
import styles from "./portrait.module.css";

type PortraitProps = {
  /** "mark": small circle beside the hero line. "card": tall card on /sobre. */
  variant: "mark" | "card";
  sizes: string;
};

export function Portrait({ variant, sizes }: PortraitProps) {
  return (
    <picture className={`${styles.frame} ${styles[variant]}`}>
      <source type="image/webp" srcSet={PORTRAIT.webpSrcSet} sizes={sizes} />
      <img
        className={styles.img}
        src={PORTRAIT.src}
        width={PORTRAIT.width}
        height={PORTRAIT.height}
        alt={PORTRAIT.alt}
        decoding="async"
      />
    </picture>
  );
}
