import type { Journal, JournalHighlightPage as JournalHighlight } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalBreadcrumbs from "./JournalBreadcrumbs";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import styles from "./journal-detail.module.css";

export default function JournalHighlightPage({ journal, highlight }: { journal: Journal; highlight: JournalHighlight }) {
  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}>
          <JournalBreadcrumbs journalId={journal.id} section={highlight.title} title={journal.title} />
        </div>
        <JournalHero journal={journal} />
        <JournalNavigation activeId="journal-highlights" items={journal.navigation} journalId={journal.id} />
        <div className={styles.container}>
          <section className={styles.aboutSection}>
            <h1 className={styles.sectionTitle}>{highlight.title}</h1>
            {highlight.description ? (
              <p className={styles.aboutCopy}>{highlight.description}</p>
            ) : (
              <p className={styles.mutedCopy}>More information is not available yet.</p>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
