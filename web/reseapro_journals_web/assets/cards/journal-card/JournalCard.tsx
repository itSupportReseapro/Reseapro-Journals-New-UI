import Image from "next/image";
import Link from "next/link";
import { Card } from "@/assets/cards";
import IssueIcon from "@/assets/icons/journal-icon/issue-gray.svg";
import OpenAccessIcon from "@/assets/icons/journal-icon/Open-Accses.svg";
import VolumeIcon from "@/assets/icons/journal-icon/volume-gray.svg";
import type { JournalCoverTheme } from "@/lib/journals/types";
import styles from "./journal-card.module.css";

export type JournalCardProps = {
  id: string;
  title: string;
  coverTheme: JournalCoverTheme;
  coverImage?: string;
  subject: string;
  access: string;
  volume: string;
  issue: string;
};

const coverLabels = {
  agriculture: "Agriculture and Livestock Farming",
  robotics: "Artificial Intelligence and Robotics",
  biochemistry: "Biochemical Sciences",
  bioinformatics: "Bioinformatics and Computational Biology",
  general: "Research Journal",
};

const coverMarks = {
  agriculture: "AG",
  robotics: "AI",
  biochemistry: "BIO",
  bioinformatics: "DNA",
  general: "RJ",
};

export default function JournalCard({
  id,
  title,
  coverTheme,
  coverImage,
  subject,
  access,
  volume,
  issue,
}: JournalCardProps) {
  return (
    <Link className={styles.cardLink} href={`/journals/${encodeURIComponent(id)}`} aria-label={`View ${title}`}>
    <Card
      as="article"
      aria-label={title}
      className={styles.card}
      padding="none"
      radius="md"
      variant="elevated"
    >
      <div
        aria-label={`${title} journal cover`}
        className={`${styles.cover} ${styles[coverTheme]} ${coverImage ? styles.coverWithImage : ""}`}
        role="img"
      >
        {coverImage ? (
          <Image
            alt=""
            className={styles.coverImage}
            fill
            sizes="100px"
            src={coverImage}
            unoptimized
          />
        ) : (
          <>
            <div className={styles.coverTopline}>
              <span className={styles.coverBrand}>RESEAPRO<br />JOURNALS</span>
              <span aria-hidden="true" className={styles.coverSeal}>
                {coverMarks[coverTheme]}
              </span>
            </div>
            <span className={styles.coverTitle}>{coverLabels[coverTheme]}</span>
            <span className={styles.coverUrl}>www.reseaprojournals.com</span>
            <span aria-hidden="true" className={styles.artwork} />
          </>
        )}
      </div>

      <div className={styles.details}>
        <div className={styles.tags}>
          <span className={styles.subjectTag}>{subject}</span>
          {access.toLowerCase().includes("open") ? (
            <Image
              alt="Open Access"
              className={styles.accessIcon}
              height={25}
              src={OpenAccessIcon}
              width={65}
            />
          ) : (
            <span className={styles.accessTag}>{access}</span>
          )}
        </div>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.metadata}>
          <span className={styles.metadataItem}>
            <Image src={VolumeIcon} width={20} height={20} alt="" aria-hidden="true" />
            <span>Volume : {volume}</span>
          </span>
          <span aria-hidden="true" className={styles.metadataDivider} />
          <span className={styles.metadataItem}>
            <Image src={IssueIcon} width={20} height={20} alt="" aria-hidden="true" />
            <span>Issue : {issue}</span>
          </span>
        </div>
        <span className={styles.viewJournal}>
          View Journal <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Card>
    </Link>
  );
}
