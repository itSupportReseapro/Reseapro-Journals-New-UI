import Link from "next/link";
import styles from "./journal-detail.module.css";

export default function JournalBreadcrumbs({ title }: { title: string }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
      <Link href="/">Home</Link>
      <span aria-hidden="true" className={styles.breadcrumbChevron} />
      <Link href="/journals">Journal</Link>
      <span aria-hidden="true" className={styles.breadcrumbChevron} />
      <span aria-current="page" className={styles.currentBreadcrumb}>{title}</span>
    </nav>
  );
}

