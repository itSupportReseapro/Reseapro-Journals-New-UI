import type { Journal } from "@/lib/journals/types";
import AthenaDebugPanel from "@/components/debug/AthenaDebugPanel";
import EmptyState from "@/components/empty-state/EmptyState";
import SiteFooter from "@/components/site-footer/SiteFooter";
import { EditorialProfileCard } from "./EditorialInChiefPage";
import JournalPageLayout from "./JournalPageLayout";
import styles from "./journal-detail.module.css";

export default function EditorialBoardPage({ journal }: { journal: Journal }) {
  const profiles = journal.editorialBoard ?? [];
  return <>
    <JournalPageLayout journal={journal} section="Editorial Board">
        <section className={styles.aboutSection} id="editorial-board">
          <h1 className={`${styles.sectionTitle} ${styles.editorialTitle}`}>Editorial Board</h1>
          <p className={styles.editorIntro}>Our editorial board comprises distinguished experts committed to upholding the highest standards of peer-reviewed research.</p>
          <div className={styles.editorProfileList}>{profiles.length ? profiles.map((profile) => <EditorialProfileCard key={profile.id} profile={profile} />) : (
            <EmptyState
              title="Editorial Board is not available yet."
              description="This journal hasn’t added its editorial board information yet. Explore the journal home for more information."
              href={`/journals/${encodeURIComponent(journal.id)}`}
              buttonLabel="Go to journal"
            />
          )}</div>
        </section>
    </JournalPageLayout>
    <SiteFooter />
    <AthenaDebugPanel slug={journal.id} label="Editorial Board source data" focusKey="editorial_board" />
  </>;
}
