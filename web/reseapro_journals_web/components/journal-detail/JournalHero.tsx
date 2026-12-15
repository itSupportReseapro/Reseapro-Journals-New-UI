import Image from "next/image";
import OpenAccessIcon from "@/assets/icons/journal-icon/Open-Accses.svg";
import JournalCover from "@/assets/cards/journal-card/JournalCover";
import type { Journal } from "@/lib/journals/types";
import JournalBreadcrumbs from "./JournalBreadcrumbs";
import styles from "./journal-detail.module.css";

export default function JournalHero({
  journal,
  breadcrumbSection,
}: {
  journal: Journal;
  breadcrumbSection?: string;
}) {
  return (
    <section aria-label="Journal overview" className={styles.heroBand} id="journal-top">
      <div className={styles.heroInner}>
        <div className={styles.heroBreadcrumbs}>
          <JournalBreadcrumbs
            journalId={journal.id}
            section={breadcrumbSection}
            title={journal.title}
          />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroCover}>
            <JournalCover
              coverImage={journal.logoImage}
              title={journal.title}
              variant="hero"
            />
          </div>
          <div className={styles.heroDetails}>
            <h1>{journal.title}</h1>
            <p>ISSN: {journal.issn || "Not provided"}</p>
          </div>
          {journal.access.toLowerCase().includes("open") && (
            <Image
              alt="Open Access"
              className={styles.openAccess}
              height={52}
              src={OpenAccessIcon}
              width={136}
            />
          )}
        </div>
      </div>
    </section>
  );
}

