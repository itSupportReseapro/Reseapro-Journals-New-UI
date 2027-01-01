"use client";

import { useEffect, useMemo } from "react";
import { JournalCard } from "@/assets/cards";
import { useJournalAlphabetFilter } from "@/components/navbar/JournalAlphabetFilterContext";
import AthenaDebugPanel from "@/components/debug/AthenaDebugPanel";
import EmptyState from "@/components/empty-state/EmptyState";
import SiteFooter from "@/components/site-footer/SiteFooter";
import { useJournals } from "@/hooks/journals/useJournals";
import type { JournalListQuery } from "@/lib/journals/public-api-types";
import type { JournalPage, JournalSummary } from "@/lib/journals/types";
import styles from "./journals-page.module.css";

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
  const { activeLetter, setAvailableLetters } = useJournalAlphabetFilter();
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

  const availableLetterKey = Array.from(new Set(
    page.data
      .map((journal) => getJournalLetter(journal.title))
      .filter((letter) => /^[A-Z]$/.test(letter)),
  )).sort().join("");
  const availableLetters = useMemo(() => new Set(availableLetterKey), [availableLetterKey]);
  useEffect(() => {
    setAvailableLetters(page.loading ? null : availableLetters);
  }, [availableLetters, page.loading, setAvailableLetters]);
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
          {page.error ? (
            <EmptyState
              title="We couldn’t load the journals."
              description="The journal service is temporarily unavailable. Please try again later or explore the journals home."
              href="/"
              buttonLabel="Go to homepage"
            />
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
            <EmptyState
              title="Oops... There’s nothing here, yet."
              description="We couldn't find any journals here. Try adjusting your search or explore all journals."
              href="/"
              buttonLabel="Go to homepage"
            />
          ) : null}

          {page.loading && page.data.length > 0 ? <p className={styles.loadingStatus} role="status">Updating journal results...</p> : null}
        </div>
      </main>

      <AthenaDebugPanel endpoint="list" label="Journal listing response" />
      <SiteFooter />
    </>
  );
}
