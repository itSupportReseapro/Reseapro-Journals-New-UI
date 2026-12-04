"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { JournalCard } from "@/assets/cards";
import { PrimaryButton } from "@/assets/buttons";
import { InputField } from "@/assets/textbox";
import SearchIcon from "@/assets/icons/journal-icon/search_icon.svg";
import ArrowIcon from "@/assets/icons/button-icon/arrow-up-right-white.svg";
import { useJournals } from "@/hooks/journals/useJournals";
import type { JournalListQuery } from "@/lib/journals/public-api-types";
import type { JournalPage, JournalSummary } from "@/lib/journals/types";
import styles from "./journals-page.module.css";

const alphabet = ["All", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

export default function AllJournalsPage({
  initialPage,
  initialQuery,
  initialError,
  initialRetryAfter,
}: {
  initialPage: JournalPage<JournalSummary>;
  initialQuery: JournalListQuery;
  initialError?: string;
  initialRetryAfter?: string;
}) {
  const [query, setQuery] = useState("");
  const [activeLetter, setActiveLetter] = useState("All");
  const [offset, setOffset] = useState(initialQuery.offset ?? 0);
  const pageSize = initialQuery.limit ?? 12;
  const journalQuery: JournalListQuery = {
    ...initialQuery,
    q: query.trim() || undefined,
    offset,
  };
  const page = useJournals(journalQuery, initialPage, initialError, initialRetryAfter);

  const filteredJournals = page.data.filter((journal) =>
    activeLetter === "All" || journal.title.trim().toUpperCase().startsWith(activeLetter),
  );

  const journalGroups = Object.entries(
    filteredJournals.reduce<Record<string, JournalSummary[]>>((groups, journal) => {
      const letter = journal.title.trim().charAt(0).toUpperCase();
      if (!letter) return groups;
      (groups[letter] ??= []).push(journal);
      return groups;
    }, {}),
  ).sort(([firstLetter], [secondLetter]) => firstLetter.localeCompare(secondLetter));

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOffset(0);
  }

  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}>
          <header className={styles.searchSection}>
            <h1>Showing {page.pagination.total} Journals</h1>
            <form className={styles.searchForm} onSubmit={handleSearch} role="search">
              <label className={styles.searchLabel} htmlFor="journal-search">Search Journals :</label>
              <div className={styles.searchControls}>
                <div className={styles.inputWrap}>
                  <InputField
                    aria-label="Search journals"
                    className={styles.searchInput}
                    controlClassName={styles.searchControl}
                    id="journal-search"
                    inputSize="md"
                    name="q"
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setOffset(0);
                    }}
                    placeholder="Search by journal name, subject, or keyword..."
                    value={query}
                  />
                  <Image alt="" aria-hidden="true" className={styles.searchIcon} height={20} src={SearchIcon} width={20} />
                </div>
                <PrimaryButton
                  className={styles.findButton}
                  leftIcon={null}
                  rightIcon={<Image src={ArrowIcon} width={16} height={16} alt="" aria-hidden="true" />}
                  size="lg"
                  style={{ backgroundColor: "#0466C8", borderColor: "#0466C8", color: "#fff" }}
                  type="submit"
                >
                  Find Journal
                </PrimaryButton>
              </div>
              <p className={styles.searchHint}>Search by journal name, subject, or keyword...</p>
            </form>

            <nav className={styles.alphabet} aria-label="Filter journals by first letter">
              {alphabet.map((letter) => (
                <button
                  aria-pressed={activeLetter === letter}
                  className={`${styles.letterButton} ${activeLetter === letter ? styles.activeLetter : ""}`}
                  key={letter}
                  onClick={() => {
                    setActiveLetter(letter);
                    setOffset(0);
                  }}
                  type="button"
                >
                  {letter}
                </button>
              ))}
            </nav>
          </header>

          {page.error ? (
            <div className={styles.apiState} role="alert">
              <p>{page.error}</p>
              {page.retryWaitMs > 0 ? (
                <p>Please wait {Math.ceil(page.retryWaitMs / 1000)} seconds before retrying.</p>
              ) : (
                <PrimaryButton onClick={page.retry} size="md" type="button">Retry</PrimaryButton>
              )}
            </div>
          ) : filteredJournals.length > 0 ? (
            <section aria-label="Journal results" className={styles.journalGrid}>
              {journalGroups.map(([letter, group]) => (
                <div className={styles.journalGroup} key={letter}>
                  <h2 className={styles.letterHeading}>{letter}</h2>
                  <div className={styles.journalGroupCards}>
                    {group.map((journal) => (
                      <JournalCard
                        id={journal.id}
                        access={journal.access}
                        coverImage={journal.coverImage}
                        coverTheme={journal.coverTheme}
                        key={journal.id}
                        issue={journal.issue ?? ""}
                        subject={journal.subject ?? ""}
                        title={journal.title}
                        volume={journal.volume ?? ""}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </section>
          ) : page.loading ? (
            <p className={styles.emptyState} role="status">Loading journals...</p>
          ) : (
            <p className={styles.emptyState}>No journals match your search.</p>
          )}

          {page.loading && page.data.length > 0 ? <p className={styles.loadingStatus} role="status">Updating journal results...</p> : null}
          <nav className={styles.pagination} aria-label="Journal pages">
            <span>Showing {page.pagination.total === 0 ? 0 : page.pagination.offset + 1}–{Math.min(page.pagination.offset + page.data.length, page.pagination.total)} of {page.pagination.total}</span>
            <div>
              <PrimaryButton
                disabled={offset <= 0 || page.loading}
                onClick={() => setOffset((current) => Math.max(0, current - pageSize))}
                size="md"
                type="button"
              >Previous</PrimaryButton>
              <PrimaryButton
                disabled={offset + pageSize >= page.pagination.total || page.loading}
                onClick={() => setOffset((current) => current + pageSize)}
                size="md"
                type="button"
              >Next</PrimaryButton>
            </div>
          </nav>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div className={styles.footerBrandBlock}>
              <p className={styles.footerLogo}>RESEAPRO<br /><span>JOURNALS</span></p>
              <p>Reseapro Journals supports global researchers by publishing peer-reviewed open-access journals with rigorous and impartial peer-review research, DOI assignment, and wide research sharing across academic disciplines.</p>
            </div>
            <div className={styles.subscribe}>
              <h2>Get the latest information</h2>
              <div className={styles.subscribeForm}>
                <InputField aria-label="Your email address" placeholder="Enter your email" inputSize="md" />
                <PrimaryButton
                  className={styles.subscribeButton}
                  leftIcon={null}
                  rightIcon={<Image src={ArrowIcon} width={16} height={16} alt="" aria-hidden="true" />}
                  size="md"
                  style={{ backgroundColor: "#0466C8", borderColor: "#0466C8", color: "#fff" }}
                >
                  Subscribe Now
                </PrimaryButton>
              </div>
            </div>
          </div>
          <div className={styles.footerLinks}>
            <div><h3>Further Information</h3><a href="#">Peer Review Policy</a><a href="#">Registration</a><a href="#">Contact Reseapro Journal</a></div>
            <div><h3>Roles and Responsibility</h3><a href="#">For Authors</a><a href="#">For Reviewers</a><a href="#">For Editors</a></div>
            <div><h3>E-mail</h3><a href="mailto:Support@reseaprojournals.com">Support@reseaprojournals.com</a><h3>Contact</h3><a href="tel:+16469938590">+1 (646) 993-8590</a></div>
            <div><h3>Follow Us</h3><p>LinkedIn | Facebook | Instagram | X</p><h3>Office Address</h3><p>Unit No - DCB-401, 4th Floor, DLF Cyber City,<br />Chandaka Industrial Estate, Patia,<br />Bhubaneswar - 751024, Odisha, India</p></div>
          </div>
          <div className={styles.footerBottom}><span>Copyright 2026 - www.reseaprojournals.com. All rights reserved.</span><span>Privacy Policy | Terms and Conditions</span></div>
        </div>
      </footer>
    </>
  );
}
