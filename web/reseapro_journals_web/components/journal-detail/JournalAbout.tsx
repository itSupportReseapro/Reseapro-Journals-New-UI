import Image from "next/image";
import OpenAccessBadge from "./OpenAccessBadge";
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
  className = "",
}: {
  blocks?: JournalContentBlock[];
  className?: string;
}) {
  if (!blocks?.length) return <p className={styles.mutedCopy}>Journal information is not available yet.</p>;
  return blocks.map((block) => <ContentBlock block={block} className={className} key={block.id} />);
}

export default function JournalAbout({
  paragraphs,
  aimAndScope,
  coverImage,
  logoImage,
  access,
  issn,
  title,
}: {
  paragraphs?: JournalContentBlock[];
  aimAndScope?: JournalContentBlock[];
  coverImage?: string;
  logoImage?: string;
  access: string;
  issn?: string;
  title: string;
}) {
  const journalImage = coverImage || logoImage;
  const displayIssn = issn?.trim();
  const hasOpenAccess = access.toLowerCase().includes("open");

  return (
    <div className={styles.aboutContent}>
      <section className={styles.aboutSection} id="about-journal">
        <div className={styles.aboutIntroFlow}>
          {journalImage ? (
            <div className={styles.aboutJournalVisual}>
              <Image
                alt={`${journalImage === coverImage ? "Cover" : "Logo"} of ${title}`}
                className={`${styles.aboutJournalImage} ${coverImage ? "" : styles.aboutJournalImageLogo}`}
                height={151}
                sizes="106px"
                src={journalImage}
                unoptimized
                width={106}
              />
              {hasOpenAccess ? (
                <OpenAccessBadge />
              ) : null}
              {displayIssn ? <span className={styles.aboutIssn}>ISSN: {displayIssn}</span> : null}
            </div>
          ) : null}
          <h2 className={styles.sectionTitle}>{title}</h2>
          {!journalImage && displayIssn ? <p className={styles.aboutIssnFallback}>ISSN: {displayIssn}</p> : null}
          <ContentBlocks blocks={paragraphs} className={styles.aboutJournalCopy} />
        </div>
      </section>
      {aimAndScope?.length ? (
        <section className={styles.aimScopeSection} id="aim-and-scope">
          <h2 className={styles.sectionTitle}>Aim &amp; Scope</h2>
          <ContentBlocks blocks={aimAndScope} />
        </section>
      ) : null}
    </div>
  );
}

