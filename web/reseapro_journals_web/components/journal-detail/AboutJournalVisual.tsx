import Image from "next/image";
import OpenAccessBadge from "./OpenAccessBadge";
import styles from "./journal-detail.module.css";

export type AboutJournalVisualProps = {
  coverImage?: string;
  logoImage?: string;
  access: string;
  issn?: string;
  title: string;
};

export default function AboutJournalVisual({
  coverImage,
  logoImage,
  access,
  issn,
  title,
}: AboutJournalVisualProps) {
  const journalImage = coverImage || logoImage;
  if (!journalImage) return null;

  const displayIssn = issn?.trim();
  const hasOpenAccess = access.toLowerCase().includes("open");

  return (
    <div className={styles.aboutJournalVisual}>
      <div className={styles.aboutJournalImageFrame}>
        <Image
          alt={`${journalImage === coverImage ? "Cover" : "Logo"} of ${title}`}
          className={`${styles.aboutJournalImage} ${coverImage ? "" : styles.aboutJournalImageLogo}`}
          height={160}
          sizes="113px"
          src={journalImage}
          unoptimized
          width={113}
        />
        {coverImage ? (
          <>
            <div aria-hidden="true" className={styles.aboutCoverFooterShadow} />
            <div className={styles.aboutCoverHeader}>
              <span className={styles.aboutCoverTitle}>{title}</span>
              {logoImage ? (
                <span className={styles.aboutCoverLogoFrame}>
                  <Image
                    alt=""
                    className={styles.aboutCoverLogo}
                    height={23.14}
                    src={logoImage}
                    unoptimized
                    width={23.14}
                  />
                </span>
              ) : null}
            </div>
            <div className={styles.aboutCoverWebsite}>www.reseaprojournals.com</div>
          </>
        ) : null}
        {hasOpenAccess ? <OpenAccessBadge /> : null}
      </div>
      {displayIssn ? <span className={styles.aboutIssn}>ISSN: {displayIssn}</span> : null}
    </div>
  );
}
