import { Portrait } from "@/components/portrait";
import { aboutIntro } from "@/lib/site";
import styles from "./intro.module.css";

export function Intro() {
  return (
    <div className={styles.intro}>
      <div className={styles.portrait}>
        <Portrait variant="card" sizes="(max-width: 760px) 60vw, 15rem" />
      </div>
      <p className={styles.lede}>{aboutIntro[0]}</p>
      <p className={styles.body}>{aboutIntro[1]}</p>
    </div>
  );
}
