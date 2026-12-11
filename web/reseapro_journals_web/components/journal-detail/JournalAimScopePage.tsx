import type { Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalBreadcrumbs from "./JournalBreadcrumbs";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import styles from "./journal-detail.module.css";

export default function JournalAimScopePage({ journal }: { journal: Journal }) {
  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}><JournalBreadcrumbs journalId={journal.id} section="Aim & Scope" title={journal.title} /></div>
        <JournalHero journal={journal} />
        <JournalNavigation activeId="aim-scope" items={journal.navigation} journalId={journal.id} />
        <div className={styles.container}>
          <section className={styles.aboutSection} id="aim-and-scope">
            <h1 className={styles.sectionTitle}>Aim &amp; Scope</h1>
            {journal.aimAndScope?.length ? journal.aimAndScope.map((block) => block.isHtml ? (
              <div className={`${styles.aboutCopy} ${styles.richHtml}`} dangerouslySetInnerHTML={{ __html: block.content }} key={block.id} />
            ) : <p className={styles.aboutCopy} key={block.id}>{block.content}</p>) : (
              <p className={styles.mutedCopy}>Aim and scope information is not available yet.</p>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
