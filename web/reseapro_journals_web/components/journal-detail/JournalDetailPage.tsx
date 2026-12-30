import type { Journal } from "@/lib/journals/types";
import SiteFooter from "@/components/site-footer/SiteFooter";
import AuthorInformationForm from "./AuthorInformationForm";
import JournalAbout from "./JournalAbout";
import JournalGlanceSection from "./JournalGlanceSection";
import JournalHero from "./JournalHero";
import JournalBreadcrumbs from "./JournalBreadcrumbs";
import JournalIndexingSection from "./JournalIndexingSection";
import LatestJournalSection from "./LatestJournalSection";
import JournalNavigation from "./JournalNavigation";
import styles from "./journal-detail.module.css";

export default function JournalDetailPage({ journal }: { journal: Journal }) {
  return (
    <>
      <main className={styles.page}>
        <JournalNavigation items={journal.navigation} journalId={journal.id} logoImage={journal.logoImage} topBar />
        <JournalHero journal={journal} />
        <div className={styles.container}>
          <div className={styles.contentBreadcrumbs}>
            <JournalBreadcrumbs journalId={journal.id} title={journal.title} />
          </div>
          <div className={styles.overviewGrid}>
            <JournalAbout
              access={journal.access}
              coverImage={journal.id === "ai-robotics" ? "/images/ai-robotics-cover.png" : journal.coverImage}
              issn={journal.issn}
              logoImage={journal.logoImage}
              paragraphs={journal.about}
              title={journal.title}
            />
            <AuthorInformationForm />
          </div>
          <JournalIndexingSection
            databases={journal.indexingDatabases}
          />
          <JournalGlanceSection
            publicationTimeline={journal.publicationTimeline}
            publicationFrequency={journal.publicationFrequency}
            subject={journal.subject}
          />
          <LatestJournalSection articles={journal.latestArticles} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

