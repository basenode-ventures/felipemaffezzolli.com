import { roles } from "@/lib/site";
import styles from "./role-list.module.css";

export function RoleList() {
  return (
    <ol className={styles.list}>
      {roles.map((role) => (
        <li key={`${role.org}-${role.period}`} className={styles.item}>
          <p className={styles.period}>{role.period}</p>
          <p className={styles.title}>
            {role.title},{" "}
            {role.orgHref ? (
              <a
                href={role.orgHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.org}
              >
                {role.org}
              </a>
            ) : (
              role.org
            )}
            {role.location ? (
              <span className={styles.location}>, {role.location}</span>
            ) : null}
          </p>
          <p className={styles.summary}>{role.summary}</p>
        </li>
      ))}
    </ol>
  );
}
