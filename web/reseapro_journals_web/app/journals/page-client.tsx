"use client";

import { useState } from "react";
import { JournalCard } from "@/assets/cards";
import { IconButton } from "@/assets/buttons";
import SiteFooter from "@/components/site-footer/SiteFooter";
import { useJournals } from "@/hooks/journals/useJournals";
import type { JournalListQuery } from "@/lib/journals/public-api-types";
import type { JournalPage, JournalSummary } from "@/lib/journals/types";
import styles from "./journals-page.module.css";

const alphabet = ["All", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

function getJournalLetter(title: string) {
  return title.trim().replace(/^journal\s+of\s+/i, "").charAt(0).toUpperCase();
}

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
  const query = initialQuery.q ?? "";
  const [activeLetter, setActiveLetter] = useState("All");
  const filters = initialQuery;
  const journalQuery: JournalListQuery = {
    ...initialQuery,
    q: query.trim() || undefined,
    access_type: filters.access_type,
    accepts_submissions: filters.accepts_submissions,
    sort: filters.sort ?? initialQuery.sort,
    order: filters.order ?? initialQuery.order,
    offset: initialQuery.offset ?? 0,
  };
  const page = useJournals(journalQuery, initialPage, initialError, initialRetryAfter);

  const availableLetters = new Set(
    page.data
      .map((journal) => getJournalLetter(journal.title))
      .filter((letter) => /^[A-Z]$/.test(letter)),
  );
  const selectedLetter = activeLetter === "All" || availableLetters.has(activeLetter)
    ? activeLetter
    : "All";

  const filteredJournals = page.data.filter((journal) =>
    selectedLetter === "All" || getJournalLetter(journal.title) === selectedLetter,
  );
  const journalGroups = Object.entries(
    filteredJournals.reduce<Record<string, JournalSummary[]>>((groups, journal) => {
      const letter = getJournalLetter(journal.title);
      if (!letter) return groups;
      (groups[letter] ??= []).push(journal);
      return groups;
    }, {}),
  ).sort(([firstLetter], [secondLetter]) => firstLetter.localeCompare(secondLetter));

  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}>
          <p className={styles.resultsSummary}>Showing {page.pagination.total} Journals</p>
          <nav className={styles.alphabet} aria-label="Filter journals by first letter">
            {alphabet.map((letter) => (
              <IconButton
                aria-pressed={selectedLetter === letter}
                className={`${styles.letterButton} ${selectedLetter === letter ? styles.activeLetter : ""}`}
                disabled={letter !== "All" && !page.loading && !availableLetters.has(letter)}
                key={letter}
                label={letter === "All" ? "Show all journals" : `Filter journals starting with ${letter}`}
                onClick={() => {
                  setActiveLetter(letter);
                }}
                type="button"
                icon={null}
                text={letter}
              />
            ))}
          </nav>

          {page.error ? (
            <p className={styles.emptyState} role="alert">We couldn&apos;t load the journal list. Please try again.</p>
          ) : null}

          {filteredJournals.length > 0 ? (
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
          ) : !page.error ? (
            <p className={styles.emptyState} role="status">No journals found. Try changing your search or filters.</p>
          ) : null}

          {page.loading && page.data.length > 0 ? <p className={styles.loadingStatus} role="status">Updating journal results...</p> : null}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
