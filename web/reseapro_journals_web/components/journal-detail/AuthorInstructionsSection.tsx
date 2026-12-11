import Card from "@/assets/cards/Card";
import type { JournalContentBlock } from "@/lib/journals/types";
import styles from "./journal-detail.module.css";

export default function AuthorInstructionsSection({ blocks }: { blocks: JournalContentBlock[] }) {
  if (!blocks.length) return null;

  return (
    <section className={styles.instructionsSection} id="author-information">
      <h2 className={styles.sectionTitle}>Author Instructions</h2>
      <Card className={styles.instructionsCard} padding="md" radius="md" variant="outlined">
        {blocks.map((block) => (
          <section className={styles.instructionBlock} key={block.id}>
            {block.title ? <h3>{block.title}</h3> : null}
            <div className={styles.richHtml} dangerouslySetInnerHTML={{ __html: block.content }} />
          </section>
        ))}
      </Card>
    </section>
  );
}
