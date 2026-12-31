"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ArrowUpRightIcon from "@/assets/icons/button-icon/arrow-up-right.svg";
import DropdownArrowIcon from "@/assets/icons/navbar-icon/dropdown-arrow.svg";
import PagesIcon from "@/assets/icons/journal-icon/pages.svg";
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
                  <Image alt="" aria-hidden="true" className={styles.bookIcon} height={20} src={PagesIcon} width={20} />
                  <span>{issue.label}</span>
                </span>
                <Image
                  alt=""
                  aria-hidden="true"
                  className={`${styles.chevronIcon} ${isOpen ? styles.chevronOpen : ""}`}
                  height={8}
                  src={DropdownArrowIcon}
                  width={13}
                />
              </button>

              {isOpen ? (
                <div className={styles.issueContent} id={`issue-content-${issueKey}`}>
                  {issue.articles.map((article) => (
                    <article className={styles.articleRow} key={article.id}>
                      <div className={styles.articleCopy}>
                        <span className={styles.articleType}>Research Article</span>
                        <Link className={styles.articleTitle} href={article.href}>{article.title}</Link>
                        {article.authors?.length ? <p className={styles.authors}>{article.authors.join(", ")}</p> : null}
                      </div>
                      <div className={styles.articleFooter}>
                        {article.doi ? (
                          <p className={styles.doi}>
                            DOI: <a href={article.doi.startsWith("http") ? article.doi : `https://doi.org/${article.doi}`} rel="noreferrer" target="_blank">{article.doi}</a>
                          </p>
                        ) : null}
                        <Link className={styles.viewLink} href={article.href}>
                          View <Image alt="" aria-hidden="true" height={16} src={ArrowUpRightIcon} width={16} />
                        </Link>
                      </div>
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
