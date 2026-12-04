import Image from "next/image";
import styles from "./journal-cover.module.css";

export type JournalCoverProps = {
  title: string;
  coverImage?: string;
  variant?: "card" | "hero";
};

export default function JournalCover({
  title,
  coverImage,
  variant = "card",
}: JournalCoverProps) {
  return (
    <div
      aria-hidden={!coverImage}
      aria-label={coverImage ? `${title} journal cover` : undefined}
      className={`${styles.cover} ${styles[variant]}`}
    >
      {coverImage && (
        <Image
          alt={`${title} journal cover`}
          className={styles.coverImage}
          fill
          sizes={variant === "hero" ? "160px" : "239px"}
          src={coverImage}
          unoptimized
        />
      )}
    </div>
  );
}

