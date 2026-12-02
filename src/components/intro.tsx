import { aboutIntro } from "@/lib/site";
import styles from "./intro.module.css";

export function Intro() {
  return (
    <div className={styles.intro}>
      <p className={styles.lede}>{aboutIntro[0]}</p>
      <p className={styles.body}>{aboutIntro[1]}</p>
    </div>
  );
}
