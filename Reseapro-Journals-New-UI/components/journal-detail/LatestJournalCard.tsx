"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { LatestJournalArticle } from "@/lib/journals/types";
import TertiaryButton from "@/assets/buttons/tertiary-button";
import bookIcon from "@/assets/icons/journal-icon/book-icon.svg";
import calendarIcon from "@/assets/icons/journal-icon/calender-icon.svg";
import openAccessIcon from "@/assets/icons/journal-icon/open-access-article.svg";
import arrowUpRightIcon from "@/assets/icons/button-icon/arrow-up-right.svg";
import styles from "./latest-journal.module.css";

function formatPublishedDate(value?: string) {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function LatestJournalCard({ article }: { article: LatestJournalArticle }) {
  const router = useRouter();
  const publishedDate = formatPublishedDate(article.publishedAt);

  function openArticle() {
    if (!article.href) return;
    if (article.href.startsWith("/")) {
      router.push(article.href);
      return;
    }
    window.location.assign(article.href);
  }

  return (
    <div className={styles.cardContent}>
      <div className={styles.cardHeader}>
        <span className={styles.category}>{article.category}</span>
        {article.openAccess && (
          <Image alt="Open access" className={styles.openAccessIcon} height={25} src={openAccessIcon} width={25} />
        )}
      </div>
      <h3 className={styles.articleTitle}>{article.title}</h3>
      {article.authors && <p className={styles.authors}>{article.authors}</p>}
      <div aria-hidden="true" className={styles.rule} />
      {(publishedDate || article.pages) && (
        <div className={styles.metadata}>
          {publishedDate && (
            <span className={styles.metadataItem}>
              <Image alt="" height={20} src={calendarIcon} width={20} />
              <time dateTime={article.publishedAt}>{publishedDate}</time>
            </span>
          )}
          {publishedDate && article.pages && <span aria-hidden="true" className={styles.separator} />}
          {article.pages && (
            <span className={styles.metadataItem}>
              <Image alt="" height={20} src={bookIcon} width={20} />
              <span><strong>Pages:</strong> {article.pages}</span>
            </span>
          )}
        </div>
      )}
      <TertiaryButton
        aria-label={`Know more about ${article.title}`}
        className={styles.knowMore}
        disabled={!article.href}
        onClick={openArticle}
        rightIcon={<Image alt="" height={16} src={arrowUpRightIcon} width={16} />}
      >
        Know More
      </TertiaryButton>
    </div>
  );
}
