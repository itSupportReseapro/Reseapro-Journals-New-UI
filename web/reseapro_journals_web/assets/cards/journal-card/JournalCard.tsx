import Image from "next/image";
import Link from "next/link";
import { Card } from "@/assets/cards";
import IssueIcon from "@/assets/icons/journal-icon/issue-gray.svg";
import MobileOpenAccessIcon from "@/assets/icons/journal-icon/open-access-mobile.svg";
import OpenAccessIcon from "@/assets/icons/journal-icon/Open-Accses.svg";
import ArrowUpRightIcon from "@/assets/icons/button-icon/arrow-1.svg";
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

export default function JournalCard({
  id,
  title,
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
      <div aria-hidden={!coverImage} className={styles.cover}>
        {coverImage && (
          <Image
            alt=""
            className={styles.coverImage}
            fill
            sizes="100px"
            src={coverImage}
            unoptimized
          />
        )}
      </div>

      <div className={styles.details}>
        <div className={styles.tags}>
          {subject.trim() ? <span className={styles.subjectTag}>{subject}</span> : null}
          {access.toLowerCase().includes("open") ? (
            <>
              <Image
                alt="Open Access"
                className={styles.accessIcon}
                height={25}
                src={OpenAccessIcon}
                width={65}
              />
              <Image
                alt="Open Access"
                className={styles.mobileAccessIcon}
                height={24}
                src={MobileOpenAccessIcon}
                width={24}
              />
            </>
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
          <span>View Journal</span>
          <Image src={ArrowUpRightIcon} width={20} height={20} alt="" aria-hidden="true" />
        </span>
      </div>
    </Card>
    </Link>
  );
}
