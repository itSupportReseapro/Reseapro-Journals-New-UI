import type { Journal } from "@/lib/journals/types";
import AthenaDebugPanel from "@/components/debug/AthenaDebugPanel";
import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalAbout from "./JournalAbout";
import JournalGlanceSection from "./JournalGlanceSection";
import JournalIndexingSection from "./JournalIndexingSection";
import LatestJournalSection from "./LatestJournalSection";
import JournalPageLayout from "./JournalPageLayout";

export default function JournalDetailPage({ journal }: { journal: Journal }) {
  return (
    <>
      <JournalPageLayout
        journal={journal}
        below={(
          <>
            <JournalIndexingSection databases={journal.indexingDatabases} />
            <JournalGlanceSection
              publicationTimeline={journal.publicationTimeline}
              publicationFrequency={journal.publicationFrequency}
              subject={journal.subject}
            />
            <LatestJournalSection articles={journal.latestArticles} />
          </>
        )}
      >
        <JournalAbout
          access={journal.access}
          coverImage={journal.id === "ai-robotics" ? "/images/ai-robotics-cover.png" : journal.coverImage}
          issn={journal.issn}
          journalId={journal.id}
          logoImage={journal.logoImage}
          paragraphs={journal.about}
          title={journal.title}
        />
      </JournalPageLayout>
      <SiteFooter />
      <AthenaDebugPanel slug={journal.id} />
    </>
  );
}

