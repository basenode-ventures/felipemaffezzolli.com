import styles from "./page-frame.module.css";

type PageFrameProps = {
  title: string;
  lead?: string;
  children: React.ReactNode;
};

export function PageFrame({ title, lead, children }: PageFrameProps) {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
      </header>
      {children}
    </main>
  );
}
