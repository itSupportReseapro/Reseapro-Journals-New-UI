import type { EditorialProfile, Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import AuthorInformationForm from "./AuthorInformationForm";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import { EditorialProfileCard, fallbackEditorialProfile } from "./EditorialInChiefPage";
import styles from "./journal-detail.module.css";

export default function EditorialBoardPage({ journal }: { journal: Journal }) {
  const profiles = journal.editorialBoard?.length ? journal.editorialBoard : [{ ...fallbackEditorialProfile, id: "editorial-board-1" }];
  return <>
    <main className={styles.page}>
      <JournalNavigation activeId="editorial-panel" items={journal.navigation} journalId={journal.id} topBar />
      <JournalHero breadcrumbSection="Editorial Board" journal={journal} />
      <div className={styles.container}><div className={styles.sectionFormGrid}>
        <section className={styles.aboutSection} id="editorial-board">
          <h1 className={`${styles.sectionTitle} ${styles.editorialTitle}`}>Editorial Board</h1>
          <p className={styles.editorIntro}>Our editorial board comprises distinguished experts committed to upholding the highest standards of peer-reviewed research.</p>
          <div className={styles.editorProfileList}>{profiles.map((profile) => <EditorialProfileCard key={profile.id} profile={profile} />)}</div>
        </section>
        <AuthorInformationForm />
      </div></div>
    </main>
    <SiteFooter />
  </>;
}
