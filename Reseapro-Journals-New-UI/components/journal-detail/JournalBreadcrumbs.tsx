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
      <span className={styles.breadcrumbSegment}>
        <Link href="/">Home</Link>
        <span aria-hidden="true" className={styles.breadcrumbChevron} />
      </span>
      <span className={styles.breadcrumbSegment}>
        <Link href="/journals">Journal</Link>
        <span aria-hidden="true" className={styles.breadcrumbChevron} />
      </span>
      {section ? (
        <>
          <span className={`${styles.breadcrumbSegment} ${styles.journalBreadcrumbSegment}`}>
            {journalId
              ? <Link className={styles.journalBreadcrumb} href={`/journals/${encodeURIComponent(journalId)}`}>{title}</Link>
              : <span className={`${styles.currentBreadcrumb} ${styles.journalBreadcrumb}`}>{title}</span>}
            <span aria-hidden="true" className={styles.breadcrumbChevron} />
          </span>
          <span aria-current="page" className={`${styles.currentBreadcrumb} ${styles.breadcrumbCurrentItem}`}>{section}</span>
        </>
      ) : (
        <span aria-current="page" className={`${styles.currentBreadcrumb} ${styles.breadcrumbCurrentItem}`}>{title}</span>
      )}
    </nav>
  );
}

