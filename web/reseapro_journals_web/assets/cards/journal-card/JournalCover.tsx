"use client";

import styles from "./journal-cover.module.css";

export type JournalCoverProps = {
  title: string;
  coverImage?: string;
  fallbackImage?: string;
  className?: string;
  variant?: "card" | "hero" | "rail";
};

export default function JournalCover({
  title,
  coverImage,
  fallbackImage,
  className = "",
  variant = "card",
}: JournalCoverProps) {
  const imageSource = coverImage || fallbackImage;
  return (
    <div
      className={`${styles.cover} ${styles[variant]} ${className}`.trim()}
    >
      {imageSource && (
        <img
          alt={`${title} cover`}
          className={styles.coverImage}
          sizes={variant === "hero" ? "80px" : "239px"}
          src={imageSource}
          onError={(event) => {
            if (fallbackImage && event.currentTarget.src !== new URL(fallbackImage, window.location.href).href) {
              event.currentTarget.src = fallbackImage;
            }
          }}
        />
      )}
    </div>
  );
}

