import Image from "next/image";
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
  title,
}: {
  paragraphs?: JournalContentBlock[];
  aimAndScope?: JournalContentBlock[];
  coverImage?: string;
  logoImage?: string;
  title: string;
}) {
  const journalImage = coverImage || logoImage;

  return (
    <div className={styles.aboutContent}>
      <section className={styles.aboutSection} id="about-journal">
        <div className={styles.aboutIntroFlow}>
          {journalImage ? (
            <Image
              alt={`${journalImage === coverImage ? "Cover" : "Logo"} of ${title}`}
              className={`${styles.aboutJournalImage} ${coverImage ? "" : styles.aboutJournalImageLogo}`}
              height={171}
              sizes="120px"
              src={journalImage}
              unoptimized
              width={120}
            />
          ) : null}
          <h2 className={styles.sectionTitle}>About Journal</h2>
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

