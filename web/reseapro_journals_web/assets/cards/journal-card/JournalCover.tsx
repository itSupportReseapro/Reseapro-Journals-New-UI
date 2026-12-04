import Image from "next/image";
import type { JournalCoverTheme } from "@/lib/journals/types";
import styles from "./journal-cover.module.css";

const coverMarks: Record<JournalCoverTheme, string> = {
  agriculture: "AG",
  robotics: "AI",
  biochemistry: "BIO",
  bioinformatics: "DNA",
  general: "RJ",
};

export type JournalCoverProps = {
  title: string;
  coverTheme: JournalCoverTheme;
  coverImage?: string;
  variant?: "card" | "hero";
};

export default function JournalCover({
  title,
  coverTheme,
  coverImage,
  variant = "card",
}: JournalCoverProps) {
  return (
    <div
      aria-label={`${title} journal cover`}
      className={`${styles.cover} ${styles[coverTheme]} ${styles[variant]} ${coverImage ? styles.coverWithImage : ""}`}
      role="img"
    >
      {coverImage ? (
        <Image
          alt=""
          className={styles.coverImage}
          fill
          sizes={variant === "hero" ? "160px" : "239px"}
          src={coverImage}
          unoptimized
        />
      ) : (
        <>
          <div className={styles.coverTopline}>
            <span className={styles.coverBrand}>RESEAPRO<br />JOURNALS</span>
            <span aria-hidden="true" className={styles.coverSeal}>{coverMarks[coverTheme]}</span>
          </div>
          <span className={styles.coverTitle}>{title}</span>
          <span className={styles.coverUrl}>www.reseaprojournals.com</span>
          <span aria-hidden="true" className={styles.artwork} />
        </>
      )}
    </div>
  );
}

