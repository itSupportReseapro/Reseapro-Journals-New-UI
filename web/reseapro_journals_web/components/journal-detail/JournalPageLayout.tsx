import type { ReactNode } from "react";
import type { Journal } from "@/lib/journals/types";
import AuthorInformationForm from "./AuthorInformationForm";
import JournalBreadcrumbs from "./JournalBreadcrumbs";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import styles from "./journal-detail.module.css";

type JournalPageLayoutProps = {
  journal: Journal;
  section?: string;
  children: ReactNode;
  below?: ReactNode;
  sidebar?: ReactNode | null;
  variant?: "archive";
};

export default function JournalPageLayout({
  journal,
  section,
  children,
  below,
  sidebar,
  variant,
}: JournalPageLayoutProps) {
  const showSidebar = sidebar !== null;

  return (
    <main className={`${styles.page} ${variant === "archive" ? styles.archivePage : ""}`}>
      <JournalNavigation items={journal.navigation} journalId={journal.id} logoImage={journal.logoImage} topBar />
      <JournalHero journal={journal} />
      <div className={styles.container}>
        <div className={styles.journalPageBreadcrumbs}>
          <JournalBreadcrumbs journalId={journal.id} section={section} title={journal.title} />
        </div>
        <div className={`${styles.journalContentLayout} ${showSidebar ? "" : styles.journalContentLayoutFullWidth}`}>
          <div className={styles.journalMainColumn}>{children}</div>
          {showSidebar ? (
            <aside className={styles.journalSidebar}>
              {sidebar ?? <AuthorInformationForm />}
            </aside>
          ) : null}
        </div>
        {below ? <div className={styles.journalBelow}>{below}</div> : null}
      </div>
    </main>
  );
}
