import AboutJournalVisual from "./AboutJournalVisual";
import EmptyState from "@/components/empty-state/EmptyState";
import styles from "./journal-detail.module.css";
import type { JournalContentBlock } from "@/lib/journals/types";

function ContentBlock({
  block,
  className = "",
}: {
  block: JournalContentBlock;
  className?: string;
}) {
  return block.isHtml ? (
    <div
      className={`${styles.aboutCopy} ${className} ${styles.richHtml}`}
      dangerouslySetInnerHTML={{ __html: block.content }}
    />
  ) : (
    <p className={`${styles.aboutCopy} ${className}`}>{block.content}</p>
  );
}

function ContentBlocks({
  blocks,
  journalId,
  className = "",
}: {
  blocks?: JournalContentBlock[];
  journalId: string;
  className?: string;
}) {
  if (!blocks?.length) {
    return (
      <EmptyState
        title="Journal information is not available yet."
        description="This journal hasn’t added its overview yet. Explore all journals to discover more research."
        href={`/journals/${encodeURIComponent(journalId)}`}
        buttonLabel="Go to journal"
      />
    );
  }
  return blocks.map((block) => <ContentBlock block={block} className={className} key={block.id} />);
}

export default function JournalAbout({
  paragraphs,
  aimAndScope,
  coverImage,
  logoImage,
  access,
  journalId,
  issn,
  title,
}: {
  paragraphs?: JournalContentBlock[];
  aimAndScope?: JournalContentBlock[];
  coverImage?: string;
  logoImage?: string;
  access: string;
  journalId: string;
  issn?: string;
  title: string;
}) {
  const journalImage = coverImage || logoImage;
  const displayIssn = issn?.trim();

  return (
    <div className={styles.aboutContent}>
      <section className={styles.aboutSection} id="about-journal">
        <div className={styles.aboutIntroFlow}>
          <AboutJournalVisual
            access={access}
            coverImage={coverImage}
            issn={issn}
            logoImage={logoImage}
            title={title}
          />
          <h2 className={styles.sectionTitle}>{title}</h2>
          {!journalImage && displayIssn ? <p className={styles.aboutIssnFallback}>ISSN: {displayIssn}</p> : null}
          <ContentBlocks blocks={paragraphs} className={styles.aboutJournalCopy} journalId={journalId} />
        </div>
      </section>
      {aimAndScope?.length ? (
        <section className={styles.aimScopeSection} id="aim-and-scope">
          <h2 className={styles.sectionTitle}>Aim &amp; Scope</h2>
          <ContentBlocks blocks={aimAndScope} journalId={journalId} />
        </section>
      ) : null}
    </div>
  );
}

