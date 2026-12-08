import type { Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalBreadcrumbs from "./JournalBreadcrumbs";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import styles from "./journal-detail.module.css";

export default function JournalEditorialPanelPage({ journal }: { journal: Journal }) {
  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}><JournalBreadcrumbs journalId={journal.id} section="Editorial Panel" title={journal.title} /></div>
        <JournalHero journal={journal} />
        <JournalNavigation activeId="editorial-panel" items={journal.navigation} journalId={journal.id} />
        <div className={styles.container}>
          <section className={styles.aboutSection} id="editorial-panel">
            <h1 className={styles.sectionTitle}>Editorial Panel</h1>
            {journal.editorialPanel?.map((block) => <section className={styles.aimScopeSection} id={block.id} key={block.id}>
              {block.title ? <h2 className={styles.sectionTitle}>{block.title}</h2> : null}
              <p className={styles.mutedCopy}>{block.content}</p>
            </section>)}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
