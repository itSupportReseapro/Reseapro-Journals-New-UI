import type { Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import AuthorInformationForm from "./AuthorInformationForm";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import styles from "./journal-detail.module.css";

export default function JournalEditorialPanelPage({ journal }: { journal: Journal }) {
  return (
    <>
      <main className={styles.page}>
        <JournalNavigation activeId="editorial-panel" items={journal.navigation} journalId={journal.id} topBar />
        <JournalHero breadcrumbSection="Editorial Panel" journal={journal} />
        <div className={styles.container}>
          <div className={styles.sectionFormGrid}>
            <section className={styles.aboutSection} id="editorial-panel">
              <h1 className={styles.sectionTitle}>Editorial Panel</h1>
              {journal.editorialPanel?.map((block) => <section className={styles.aimScopeSection} id={block.id} key={block.id}>
                {block.title ? <h2 className={styles.sectionTitle}>{block.title}</h2> : null}
                <p className={styles.mutedCopy}>{block.content}</p>
              </section>)}
            </section>
            <AuthorInformationForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
