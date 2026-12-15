import type { EditorialProfile, Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import AuthorInformationForm from "./AuthorInformationForm";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import { EditorialProfileCard } from "./EditorialInChiefPage";
import styles from "./journal-detail.module.css";

const boardFallback: EditorialProfile = { id: "editorial-board-1", name: "Dr. R.K. Mathukia", designation: "Retd. Professor & Head, Department of Agronomy, College of Agriculture, Junagadh Agricultural University, Junagadh, Gujarat", email: "rkmathukia@gmail.com", biography: "Dr. R. K. Mathukia is a retired Professor and Head of Agronomy with 33 years of professional experience spanning teaching, research, extension, and academic administration. He holds a Ph.D. in Agronomy from Junagadh Agricultural University (JAU), along with M.Sc. degrees in Agriculture. His academic and research contributions include 162 journal publications, 47 books/book chapters, 129 research reports, and participation in 24 externally funded research projects. He has guided 22 M.Sc. and 11 Ph.D. students and contributed extensively to agricultural extension through popular articles, training, and the Sardar Patel Award for Extension. He has also served in several academic and administrative positions at JAU and contributed as an editorial board member and reviewer for numerous journals." };

export default function EditorialBoardPage({ journal }: { journal: Journal }) {
  const profiles = journal.editorialBoard?.length ? journal.editorialBoard : [boardFallback];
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
