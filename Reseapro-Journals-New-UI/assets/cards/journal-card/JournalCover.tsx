"use client";

import { useEffect } from "react";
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
  useEffect(() => {
    console.log("[JournalCover] Image source", {
      title,
      variant,
      coverImage,
      missingImage: !coverImage,
    });
  }, [title, variant, coverImage]);

  return (
    <div
          aria-hidden={!coverImage}
          aria-label={coverImage ? `${title} journal logo` : undefined}
      className={`${styles.cover} ${styles[variant]}`}
    >
      {coverImage && (
        <img
          alt={`${title} journal logo`}
          className={styles.coverImage}
          sizes={variant === "hero" ? "80px" : "239px"}
          src={coverImage}
          onLoad={(event) => {
            const image = event.currentTarget;
            console.log("[JournalCover] Image loaded", {
              title,
              src: image.currentSrc || image.src,
              width: image.naturalWidth,
              height: image.naturalHeight,
            });
          }}
          onError={(event) => {
            const image = event.currentTarget;
            console.log("[JournalCover] Image failed to load", {
              title,
              coverImage,
              src: image.currentSrc || image.src,
            });
          }}
        />
      )}
    </div>
  );
}

