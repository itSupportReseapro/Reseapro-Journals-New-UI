import type { EditorialProfile, Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import { EditorialProfileCard, fallbackEditorialProfile } from "./EditorialInChiefPage";
import JournalPageLayout from "./JournalPageLayout";
import styles from "./journal-detail.module.css";

export default function EditorialBoardPage({ journal }: { journal: Journal }) {
  const profiles = journal.editorialBoard?.length ? journal.editorialBoard : [{ ...fallbackEditorialProfile, id: "editorial-board-1" }];
  return <>
    <JournalPageLayout journal={journal} section="Editorial Board">
        <section className={styles.aboutSection} id="editorial-board">
          <h1 className={`${styles.sectionTitle} ${styles.editorialTitle}`}>Editorial Board</h1>
          <p className={styles.editorIntro}>Our editorial board comprises distinguished experts committed to upholding the highest standards of peer-reviewed research.</p>
          <div className={styles.editorProfileList}>{profiles.map((profile) => <EditorialProfileCard key={profile.id} profile={profile} />)}</div>
        </section>
    </JournalPageLayout>
    <SiteFooter />
  </>;
}
