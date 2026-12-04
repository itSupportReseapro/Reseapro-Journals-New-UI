"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import JournalCard from "@/assets/cards/journal-card/JournalCard";
import PrimaryButton from "@/assets/buttons/primary-button";
import TertiaryButton from "@/assets/buttons/tertiary-button";
import InputField from "@/assets/textbox/InputField";
import SearchIcon from "@/assets/icons/journal-icon/search.svg";
import ArrowIcon from "@/assets/icons/button-icon/arrow-up-right-white.svg";
import type { JournalPage, JournalSummary } from "@/lib/journals/types";
import type { JournalListQuery } from "@/lib/journals/public-api-types";
import { useJournals } from "@/hooks/journals/useJournals";
import SiteFooter from "@/components/site-footer/SiteFooter";
import styles from "./journals-page.module.css";

const alphabet = ["All", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
const pageSize = 12;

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
  const [searchInput, setSearchInput] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [activeLetter, setActiveLetter] = useState("All");
  const [offset, setOffset] = useState(0);
  const query = useMemo<JournalListQuery>(() => ({
    q: submittedSearch.trim() || undefined,
    sort: initialQuery.sort ?? "name",
    order: initialQuery.order ?? "asc",
    limit: initialQuery.limit ?? pageSize,
    offset,
  }), [submittedSearch, offset, initialQuery]);

  const journalPage = useJournals(query, initialPage, initialError, initialRetryAfter);
  const filteredJournals = journalPage.data.filter((journal) =>
    activeLetter === "All" || journal.title.toUpperCase().startsWith(activeLetter),
  );
  const pageCount = Math.max(1, Math.ceil(journalPage.pagination.total / journalPage.pagination.limit));
  const currentPage = Math.floor(journalPage.pagination.offset / journalPage.pagination.limit) + 1;

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOffset(0);
    setSubmittedSearch(searchInput);
  }

  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}>
          <header className={styles.intro}>
            <h1>Showing {activeLetter === "All" ? journalPage.pagination.total : filteredJournals.length} Journals</h1>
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
                    maxLength={100}
                    name="q"
                    onChange={(event) => setSearchInput(event.target.value)}
                    placeholder="Search here..."
                    value={searchInput}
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
              <p className={styles.searchHint}>Search by journal name, short name, or journal code...</p>

            </form>

            <nav className={styles.alphabet} aria-label="Filter loaded journals by first letter">
              {alphabet.map((letter) => (
                <button
                  aria-pressed={activeLetter === letter}
                  className={`${styles.letterButton} ${activeLetter === letter ? styles.activeLetter : ""}`}
                  key={letter}
                  onClick={() => setActiveLetter(letter)}
                  type="button"
                >
                  {letter}
                </button>
              ))}
            </nav>
          </header>

          {journalPage.error ? (
            <div className={styles.emptyState} role="alert">
              <p>{journalPage.error}</p>
              <TertiaryButton disabled={journalPage.retryWaitMs > 0} onClick={journalPage.retry}>
                {journalPage.retryWaitMs > 0 ? `Retry in ${Math.ceil(journalPage.retryWaitMs / 1000)}s` : "Try again"}
              </TertiaryButton>
            </div>
          ) : filteredJournals.length > 0 ? (
            <>
              {journalPage.loading ? <p aria-live="polite" className={styles.loadingState}>Updating journal results…</p> : null}
              <section aria-label="Journal results" aria-busy={journalPage.loading} className={styles.journalGrid}>
                {filteredJournals.map((journal) => (
                  <Link
                    aria-label={`View ${journal.title}`}
                    className={styles.journalLink}
                    href={`/journals/${encodeURIComponent(journal.id)}`}
                    key={journal.id}
                  >
                    <JournalCard
                      access={journal.access}
                      coverImage={journal.coverImage}
                      coverTheme={journal.coverTheme}
                      issue={journal.issue}
                      subject={journal.subject}
                      title={journal.title}
                      volume={journal.volume}
                    />
                  </Link>
                ))}
              </section>
              {pageCount > 1 ? (
                <nav aria-label="Journal result pages" className={styles.pagination}>
                  <button disabled={currentPage <= 1} onClick={() => setOffset(Math.max(0, offset - pageSize))} type="button">Previous</button>
                  <span>Page {currentPage} of {pageCount}</span>
                  <button disabled={currentPage >= pageCount} onClick={() => setOffset(offset + pageSize)} type="button">Next</button>
                </nav>
              ) : null}
            </>
          ) : (
            <p className={styles.emptyState}>{journalPage.loading ? "Loading journals…" : "No journals match your search."}</p>
          )}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
