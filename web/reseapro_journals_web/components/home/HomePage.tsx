import SiteFooter from "@/components/site-footer/SiteFooter";
import JournalHero from "./JournalHero";
import OpenKnowledgeInvitation from "./OpenKnowledgeInvitation";
import PublishingProcessPreview from "./PublishingProcessPreview";
import TrustedByResearchers from "./TrustedByResearchers";
import WhyReseaproKnowledgeCommons from "./WhyReseaproKnowledgeCommons";

export default function HomePage() {
  return (
    <>
      <main className="home-page-main" aria-label="Page content">
        <JournalHero />
        <OpenKnowledgeInvitation />
        <PublishingProcessPreview />
        <WhyReseaproKnowledgeCommons />
        <TrustedByResearchers />
      </main>
      <SiteFooter />
    </>
  );
}
