import type { Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import AuthorInformationForm from "./AuthorInformationForm";
import JournalHero from "./JournalHero";
import JournalNavigation from "./JournalNavigation";
import JournalRichContent from "./JournalRichContent";
import styles from "./journal-detail.module.css";

export default function JournalAimScopePage({ journal }: { journal: Journal }) {
  return (
    <>
      <main className={styles.page}>
        <JournalNavigation activeId="aim-scope" items={journal.navigation} journalId={journal.id} topBar />
        <JournalHero breadcrumbSection="Aim & Scope" journal={journal} />
        <div className={styles.container}>
          <div className={styles.sectionFormGrid}>
            <section className={styles.aboutSection} id="aim-and-scope">
              <h1 className={styles.sectionTitle}>Aim &amp; Scope</h1>
              {journal.aimAndScope?.length ? journal.aimAndScope.map((block) => block.isHtml ? (
                <JournalRichContent className={styles.aboutCopy} html={block.content} title="Aim & Scope" key={block.id} />
              ) : <p className={styles.aboutCopy} key={block.id}>{block.content}</p>) : (
                <p className={styles.mutedCopy}>Aim and scope information is not available yet.</p>
              )}
            </section>
            <AuthorInformationForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
