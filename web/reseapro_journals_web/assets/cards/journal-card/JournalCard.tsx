import Card from "@/assets/cards/Card";
import Image from "next/image";
import IssueIcon from "@/assets/icons/journal-icon/issue.svg";
import VolumeIcon from "@/assets/icons/journal-icon/volume.svg";
import type { JournalCoverTheme } from "@/lib/journals/types";
import JournalCover from "./JournalCover";
import styles from "./journal-card.module.css";

export type JournalCardProps = {
  title: string;
  coverTheme: JournalCoverTheme;
  coverImage?: string;
  subject?: string;
  access: string;
  volume?: string;
  issue?: string;
};

export default function JournalCard({
  title,
  coverTheme,
  coverImage,
  subject,
  access,
  volume,
  issue,
}: JournalCardProps) {
  return (
    <Card
      as="article"
      aria-label={title}
      className={styles.card}
      padding="none"
      radius="md"
      variant="plain"
    >
      <JournalCover coverImage={coverImage} coverTheme={coverTheme} title={title} />

      <div className={styles.details}>
        <div className={styles.tags}>
          {subject ? <span className={styles.subjectTag}>{subject}</span> : null}
          <span className={styles.accessTag}>{access}</span>
        </div>
        <h2 className={styles.title}>{title}</h2>
        {volume || issue ? (
          <div className={styles.metadata}>
            {volume ? (
              <span className={styles.metadataItem}>
                <Image src={VolumeIcon} width={20} height={20} alt="" aria-hidden="true" />
                <span>Volume : {volume}</span>
              </span>
            ) : null}
            {volume && issue ? <span aria-hidden="true" className={styles.metadataDivider} /> : null}
            {issue ? (
              <span className={styles.metadataItem}>
                <Image src={IssueIcon} width={20} height={20} alt="" aria-hidden="true" />
                <span>Issue : {issue}</span>
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </Card>
  );
}
