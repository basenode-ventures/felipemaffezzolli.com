import { displayHref } from "@/lib/format";
import { projects } from "@/lib/site";
import styles from "./projects.module.css";

/** Equal-area sizing: wide wordmarks get shorter, stacked marks taller, so all read at one optical size. */
const logoHeight = (w: number, h: number, scale = 1) =>
  `${((3.4 * scale) / Math.sqrt(w / h)).toFixed(2)}rem`;

export function Projects() {
  return (
    <ol className={styles.list}>
      {projects.map((project, i) => (
        <li key={project.name} className="reveal">
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span className={`mono ${styles.index}`} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className={styles.mark}>
              {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG */}
              <img
                className={styles.logo}
                src={project.logo.src}
                width={project.logo.width}
                height={project.logo.height}
                alt={project.name}
                style={{ height: logoHeight(project.logo.width, project.logo.height, project.logo.scale) }}
              />
            </span>
            <span className={styles.line}>{project.line}</span>
            <span className={`mono ${styles.domain}`}>{displayHref(project.href)}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
