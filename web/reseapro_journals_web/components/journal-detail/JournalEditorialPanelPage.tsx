import type { Journal } from "@/lib/journals/types";
import AthenaDebugPanel from "@/components/debug/AthenaDebugPanel";
import EmptyState from "@/components/empty-state/EmptyState";
import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalPageLayout from "./JournalPageLayout";
import styles from "./journal-detail.module.css";

export default function JournalEditorialPanelPage({ journal }: { journal: Journal }) {
  return (
    <>
      <JournalPageLayout journal={journal} section="Editorial Panel">
        <section className={styles.aboutSection} id="editorial-panel">
          <h1 className={styles.sectionTitle}>Editorial Panel</h1>
          {journal.editorialPanel?.length ? journal.editorialPanel.map((block) => <section className={styles.aimScopeSection} id={block.id} key={block.id}>
            {block.title ? <h2 className={styles.sectionTitle}>{block.title}</h2> : null}
            <p className={styles.mutedCopy}>{block.content}</p>
          </section>) : (
            <EmptyState
              title="Editorial Panel is not available yet."
              description="This journal hasn’t added its editorial panel yet. Explore the journal home for more information."
              buttonLabel="Go to journal"
            />
          )}
        </section>
      </JournalPageLayout>
      <SiteFooter />
      <AthenaDebugPanel slug={journal.id} label="Editorial Panel source data" focusKey="editorial_panel" />
    </>
  );
}
