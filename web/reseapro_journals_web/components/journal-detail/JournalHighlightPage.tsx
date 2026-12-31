import type { Journal, JournalHighlightPage as JournalHighlight } from "@/lib/journals/types";
import AthenaDebugPanel from "@/components/debug/AthenaDebugPanel";
import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalPageLayout from "./JournalPageLayout";
import styles from "./journal-detail.module.css";

export default function JournalHighlightPage({ journal, highlight }: { journal: Journal; highlight: JournalHighlight }) {
  return (
    <>
      <JournalPageLayout journal={journal} section={highlight.title}>
        <section className={styles.aboutSection}>
          <h1 className={styles.sectionTitle}>{highlight.title}</h1>
          {highlight.description ? (
            <p className={styles.aboutCopy}>{highlight.description}</p>
          ) : (
            <p className={styles.mutedCopy}>More information is not available yet.</p>
          )}
        </section>
      </JournalPageLayout>
      <SiteFooter />
      <AthenaDebugPanel
        slug={journal.id}
        label="highlight source data"
        focusKey="highlights"
      />
    </>
  );
}
