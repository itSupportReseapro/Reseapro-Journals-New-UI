import type { Journal, JournalHighlightPage as JournalHighlight } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import AuthorInformationForm from "./AuthorInformationForm";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import styles from "./journal-detail.module.css";

export default function JournalHighlightPage({ journal, highlight }: { journal: Journal; highlight: JournalHighlight }) {
  return (
    <>
      <main className={styles.page}>
        <JournalNavigation activeId="journal-highlights" items={journal.navigation} journalId={journal.id} topBar />
        <JournalHero breadcrumbSection={highlight.title} journal={journal} />
        <div className={styles.container}>
          <div className={styles.sectionFormGrid}>
            <section className={styles.aboutSection}>
              <h1 className={styles.sectionTitle}>{highlight.title}</h1>
              {highlight.description ? (
                <p className={styles.aboutCopy}>{highlight.description}</p>
              ) : (
                <p className={styles.mutedCopy}>More information is not available yet.</p>
              )}
            </section>
            <AuthorInformationForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
