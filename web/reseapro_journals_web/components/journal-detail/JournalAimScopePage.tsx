import type { Journal } from "@/lib/journals/types";
import AthenaDebugPanel from "@/components/debug/AthenaDebugPanel";
import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalPageLayout from "./JournalPageLayout";
import JournalRichContent from "./JournalRichContent";
import styles from "./journal-detail.module.css";

export default function JournalAimScopePage({ journal }: { journal: Journal }) {
  return (
    <>
      <JournalPageLayout journal={journal} section="Aim & Scope">
        <section className={styles.aboutSection} id="aim-and-scope">
          <h1 className={styles.sectionTitle}>Aim &amp; Scope</h1>
          {journal.aimAndScope?.length ? journal.aimAndScope.map((block) => block.isHtml ? (
            <JournalRichContent className={styles.aboutCopy} html={block.content} title="Aim & Scope" key={block.id} />
          ) : <p className={styles.aboutCopy} key={block.id}>{block.content}</p>) : (
            <p className={styles.mutedCopy}>Aim and scope information is not available yet.</p>
          )}
        </section>
      </JournalPageLayout>
      <SiteFooter />
      <AthenaDebugPanel
        slug={journal.id}
        label="Aim & Scope source data"
        focusKey="aim_and_scope"
      />
    </>
  );
}
