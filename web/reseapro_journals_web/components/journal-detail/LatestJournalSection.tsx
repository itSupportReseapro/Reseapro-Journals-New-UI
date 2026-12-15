import type { LatestJournalArticle } from "@/lib/journals/types";
import Card from "@/assets/cards/Card";
import LatestJournalCard from "./LatestJournalCard";
import styles from "./latest-journal.module.css";

type LatestJournalSectionProps = {
  articles?: LatestJournalArticle[];
};

export default function LatestJournalSection({ articles }: LatestJournalSectionProps) {
  return (
    <section aria-labelledby="latest-journal-title" className={styles.section}>
      <h2 className={styles.title} id="latest-journal-title">Recent Articles</h2>
      {articles?.length ? (
        <div className={styles.grid}>
          {articles.map((article) => (
            <Card as="article" className={styles.card} key={article.id} padding="none" radius="lg" variant="outlined">
              <LatestJournalCard article={article} />
            </Card>
          ))}
        </div>
      ) : (
        <p className={styles.emptyState}>Latest journal articles are not available yet.</p>
      )}
    </section>
  );
}
