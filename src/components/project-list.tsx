import { displayHref } from "@/lib/format";
import { projects } from "@/lib/site";
import styles from "./project-list.module.css";

type ProjectListProps = {
  /** Heading level of each project name, so the page outline stays valid. */
  as: "h2" | "h3";
};

export function ProjectList({ as: Heading }: ProjectListProps) {
  return (
    <ol className={styles.list}>
      {projects.map((project, index) => (
        <li key={project.name} className={styles.item}>
          <span className={styles.num} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <Heading className={styles.name}>
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {project.name}
              </a>
            ) : (
              project.name
            )}
          </Heading>
          <p className={styles.summary}>
            {project.summary}
            {project.href ? (
              <span className={styles.domain}>
                {displayHref(project.href)}
                <span aria-hidden="true"> ↗</span>
              </span>
            ) : null}
          </p>
        </li>
      ))}
    </ol>
  );
}
