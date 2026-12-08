import Link from "next/link";
import styles from "./journal-detail.module.css";

export default function JournalBreadcrumbs({
  title,
  journalId,
  section,
}: {
  title: string;
  journalId?: string;
  section?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={`${styles.breadcrumbs} ${section ? styles.breadcrumbsWithSection : ""}`}>
      <Link href="/">Home</Link>
      <span aria-hidden="true" className={styles.breadcrumbChevron} />
      <Link href="/journals">Journal</Link>
      <span aria-hidden="true" className={styles.breadcrumbChevron} />
      {section ? (
        <>
          {journalId ? <Link className={styles.journalBreadcrumb} href={`/journals/${encodeURIComponent(journalId)}`}>{title}</Link> : <span className={styles.currentBreadcrumb}>{title}</span>}
          <span aria-hidden="true" className={styles.breadcrumbChevron} />
          <span aria-current="page" className={styles.currentBreadcrumb}>{section}</span>
        </>
      ) : (
        <span aria-current="page" className={styles.currentBreadcrumb}>{title}</span>
      )}
    </nav>
  );
}

