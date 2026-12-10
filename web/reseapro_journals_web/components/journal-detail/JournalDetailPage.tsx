import type { Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import AuthorInformationForm from "./AuthorInformationForm";
import AuthorInstructionsSection from "./AuthorInstructionsSection";
import JournalAbout from "./JournalAbout";
import JournalBreadcrumbs from "./JournalBreadcrumbs";
import JournalGlanceSection from "./JournalGlanceSection";
import JournalHero from "./JournalHero";
import JournalIndexingSection from "./JournalIndexingSection";
import LatestJournalSection from "./LatestJournalSection";
import JournalNavigation from "./JournalNavigation";
import styles from "./journal-detail.module.css";

export default function JournalDetailPage({ journal }: { journal: Journal }) {
  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}>
          <JournalBreadcrumbs title={journal.title} />
        </div>
        <JournalHero journal={journal} />
        <JournalNavigation items={journal.navigation} journalId={journal.id} />
        <div className={styles.container}>
          <div className={styles.overviewGrid}>
            <JournalAbout paragraphs={journal.about} />
            <AuthorInformationForm />
          </div>
          {journal.authorInstructions?.length ? <AuthorInstructionsSection blocks={journal.authorInstructions} /> : null}
          <JournalIndexingSection
            databases={journal.indexingDatabases}
            isCatalogFallback={journal.indexingCatalogFallback}
          />
          <JournalGlanceSection metrics={journal.metrics} publicationTimeline={journal.publicationTimeline} />
          <LatestJournalSection articles={journal.latestArticles} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

