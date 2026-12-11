import styles from "./journal-detail.module.css";
import type { JournalContentBlock } from "@/lib/journals/types";

function ContentBlocks({ blocks }: { blocks?: JournalContentBlock[] }) {
  if (!blocks?.length) return <p className={styles.mutedCopy}>Journal information is not available yet.</p>;
  return blocks.map((block) => block.isHtml ? (
    <div
      className={`${styles.aboutCopy} ${styles.richHtml}`}
      dangerouslySetInnerHTML={{ __html: block.content }}
      key={block.id}
    />
  ) : (
    <p className={styles.aboutCopy} key={block.id}>{block.content}</p>
  ));
}

export default function JournalAbout({
  paragraphs,
  aimAndScope,
}: {
  paragraphs?: JournalContentBlock[];
  aimAndScope?: JournalContentBlock[];
}) {
  return (
    <div className={styles.aboutContent}>
      <section className={styles.aboutSection} id="about-journal">
        <h2 className={styles.sectionTitle}>About Journal</h2>
        <ContentBlocks blocks={paragraphs} />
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

