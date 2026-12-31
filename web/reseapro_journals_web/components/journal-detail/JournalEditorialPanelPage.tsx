import type { Journal } from "@/lib/journals/types";
import AthenaDebugPanel from "@/components/debug/AthenaDebugPanel";
import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalPageLayout from "./JournalPageLayout";
import styles from "./journal-detail.module.css";

export default function JournalEditorialPanelPage({ journal }: { journal: Journal }) {
  return (
    <>
      <JournalPageLayout journal={journal} section="Editorial Panel">
        <section className={styles.aboutSection} id="editorial-panel">
          <h1 className={styles.sectionTitle}>Editorial Panel</h1>
          {journal.editorialPanel?.map((block) => <section className={styles.aimScopeSection} id={block.id} key={block.id}>
            {block.title ? <h2 className={styles.sectionTitle}>{block.title}</h2> : null}
            <p className={styles.mutedCopy}>{block.content}</p>
          </section>)}
        </section>
      </JournalPageLayout>
      <SiteFooter />
      <AthenaDebugPanel slug={journal.id} label="Editorial Panel source data" focusKey="editorial_panel" />
    </>
  );
}
