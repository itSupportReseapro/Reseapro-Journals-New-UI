"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./volume-issue-accordion.module.css";

export type VolumeIssueArticle = {
  id: string;
  type?: string | null;
  title: string;
  authors?: string[] | null;
  doi?: string | null;
  href: string;
};

export type VolumeIssue = {
  id: string;
  label: string;
  articles: VolumeIssueArticle[];
};

export type VolumeIssueVolume = {
  id: string;
  label: string;
  year?: string;
  issues: VolumeIssue[];
};

function BookIcon({ active = false }: { active?: boolean }) {
  return (
    <svg aria-hidden="true" className={styles.bookIcon} fill="none" viewBox="0 0 20 20">
      <path d="M2.5 4.25A1.75 1.75 0 0 1 4.25 2.5H9.5v14.75H4.25a1.75 1.75 0 0 0-1.75 1.75V4.25Z" stroke="currentColor" strokeWidth="1.25" />
      <path d="M17.5 4.25A1.75 1.75 0 0 0 15.75 2.5H10.5v14.75h5.25a1.75 1.75 0 0 1 1.75 1.75V4.25Z" stroke="currentColor" strokeWidth="1.25" />
      {active ? <path d="M4.75 5.25h3.25M4.75 7.75h3.25" stroke="currentColor" strokeLinecap="round" strokeWidth="1" /> : null}
    </svg>
  );
}

function ChevronIcon({ open = false }: { open?: boolean }) {
  return (
    <svg aria-hidden="true" className={`${styles.chevronIcon} ${open ? styles.chevronOpen : ""}`} fill="none" viewBox="0 0 16 16">
      <path d="m4 6 4 4 4-4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg aria-hidden="true" className={styles.arrowIcon} fill="none" viewBox="0 0 16 16">
      <path d="M4 12 12 4M6 4h6v6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
    </svg>
  );
}

export default function VolumeIssueAccordion({ volumes }: { volumes: VolumeIssueVolume[] }) {
  const [selectedVolumeId, setSelectedVolumeId] = useState(volumes[0]?.id ?? "");
  const [openIssueId, setOpenIssueId] = useState<string | null>(null);
  const selectedVolume = volumes.find((volume) => volume.id === selectedVolumeId) ?? volumes[0];

  if (!volumes.length || !selectedVolume) return null;

  return (
    <div className={styles.volumeLayout}>
      <nav aria-label="Archive volumes" className={styles.volumeRail}>
        {volumes.map((volume) => {
          const isSelected = volume.id === selectedVolume.id;
          return (
            <button
              aria-pressed={isSelected}
              className={`${styles.volumeButton} ${isSelected ? styles.volumeButtonActive : ""}`}
              key={volume.id}
              onClick={() => {
                setSelectedVolumeId(volume.id);
                setOpenIssueId(null);
              }}
              type="button"
            >
              <span>{volume.label}</span>
              {volume.year ? <small>{volume.year}</small> : null}
            </button>
          );
        })}
      </nav>

      <div className={styles.issueList}>
        {selectedVolume.issues.map((issue) => {
          const issueKey = `${selectedVolume.id}-${issue.id}`;
          const isOpen = openIssueId === issueKey;
          return (
            <section className={`${styles.issuePanel} ${isOpen ? styles.issuePanelOpen : ""}`} key={issue.id}>
              <button
                aria-controls={`issue-content-${issueKey}`}
                aria-expanded={isOpen}
                className={styles.issueToggle}
                onClick={() => setOpenIssueId(isOpen ? null : issueKey)}
                type="button"
              >
                <span className={styles.issueToggleLabel}>
                  <BookIcon active={isOpen} />
                  <span>{issue.label}</span>
                </span>
                <ChevronIcon open={isOpen} />
              </button>

              {isOpen ? (
                <div className={styles.issueContent} id={`issue-content-${issueKey}`}>
                  {issue.articles.map((article) => (
                    <article className={styles.articleRow} key={article.id}>
                      <div className={styles.articleCopy}>
                        <p className={styles.articleType}>{article.type || "Article"}</p>
                        <Link className={styles.articleTitle} href={article.href}>{article.title}</Link>
                        {article.authors?.length ? <p className={styles.authors}>{article.authors.join(", ")}</p> : null}
                        {article.doi ? (
                          <p className={styles.doi}>
                            DOI: <a href={article.doi.startsWith("http") ? article.doi : `https://doi.org/${article.doi}`} rel="noreferrer" target="_blank">{article.doi}</a>
                          </p>
                        ) : null}
                      </div>
                      <Link className={styles.viewButton} href={article.href}>View <ArrowUpRightIcon /></Link>
                    </article>
                  ))}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}
