import Image from "next/image";
import Card from "@/assets/cards/Card";
import type { JournalIndexingDatabase } from "@/lib/journals/types";
import styles from "./journal-detail.module.css";

function DatabaseItem({ database }: { database: JournalIndexingDatabase }) {
  const content = database.logoImage ? (
    <Image
      alt={database.name}
      className={styles.indexingLogo}
      height={44}
      src={database.logoImage}
      unoptimized
      width={180}
    />
  ) : (
    <span className={styles.indexingName}>{database.name}</span>
  );

  if (!database.href) {
    return <div className={styles.indexingItem}>{content}</div>;
  }

  const isExternal = /^https?:\/\//i.test(database.href);
  return (
    <a
      className={styles.indexingItem}
      href={database.href}
      rel={isExternal ? "noreferrer" : undefined}
      target={isExternal ? "_blank" : undefined}
    >
      {content}
    </a>
  );
}

export default function JournalIndexingSection({
  databases,
  isCatalogFallback = false,
}: {
  databases?: JournalIndexingDatabase[];
  isCatalogFallback?: boolean;
}) {
  return (
    <section className={styles.dataSection} id="journal-indexing">
      <h2 className={styles.sectionTitle}>Indexing Database</h2>
      <Card className={styles.indexingCard} padding="md" radius="md" variant="outlined">
        {isCatalogFallback ? <p className={styles.mutedCopy}>Available indexing services (not confirmed for this journal):</p> : null}
        {databases?.length ? (
          <div aria-label="Journal indexing databases" className={styles.indexingViewport}>
            <div className={styles.indexingGrid}>
              {databases.map((database) => (
                <DatabaseItem database={database} key={database.id} />
              ))}
            </div>
          </div>
        ) : (
          <p className={styles.mutedCopy}>Indexing information is not available yet.</p>
        )}
      </Card>
    </section>
  );
}

