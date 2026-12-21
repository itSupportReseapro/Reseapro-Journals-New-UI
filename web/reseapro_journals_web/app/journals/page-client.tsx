"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Form } from "@/assets/forms";
import { JournalCard } from "@/assets/cards";
import { IconButton, PrimaryButton } from "@/assets/buttons";
import { InputField, SelectField } from "@/assets/textbox";
import SearchIcon from "@/assets/icons/journal-icon/search_icon.svg";
import ArrowIcon from "@/assets/icons/button-icon/arrow-up-right-white.svg";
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
  const [query, setQuery] = useState("");
  const [activeLetter, setActiveLetter] = useState("All");
  const [filters, setFilters] = useState<Pick<JournalListQuery, "access_type" | "accepts_submissions" | "sort" | "order">>({});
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

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}>
          <header className={styles.searchSection}>
            <h1>Showing {page.pagination.total} Journals</h1>
            <Form className={styles.searchForm} onSubmit={handleSearch} role="search">
              <label className={styles.searchLabel} htmlFor="journal-search">Search Journals</label>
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
                    onChange={(event) => {
                      setQuery(event.target.value);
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
            </Form>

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
          </header>

          {page.error ? (
            <p className={styles.emptyState} role="alert">We couldn&apos;t load the journal list. Please try again.</p>
          ) : null}

          {initialPage.source === "api" ? (
            <details className={styles.filtersDisclosure}>
              <summary>More filters</summary>
              <div className={styles.filters}>
                <SelectField
                  label="Access type"
                  options={[
                    { value: "open_access", label: "Open Access" },
                    { value: "closed_access", label: "Closed Access" },
                    { value: "hybrid", label: "Hybrid" },
                  ]}
                  onChange={(event) => setFilters((current) => ({ ...current, access_type: (event.target.value || undefined) as JournalListQuery["access_type"] }))}
                  placeholder="Any access type"
                  value={filters.access_type ?? ""}
                />
                <SelectField
                  label="Accepts submissions"
                  options={[
                    { value: "true", label: "Yes" },
                    { value: "false", label: "No" },
                  ]}
                  onChange={(event) => setFilters((current) => ({ ...current, accepts_submissions: (event.target.value || undefined) as JournalListQuery["accepts_submissions"] }))}
                  placeholder="Any"
                  value={filters.accepts_submissions ?? ""}
                />
                <SelectField
                  label="Sort by"
                  options={[
                    { value: "name", label: "Journal name" },
                    { value: "short_name", label: "Short name" },
                    { value: "journal_code", label: "Journal code" },
                    { value: "established_year", label: "Established year" },
                  ]}
                  onChange={(event) => setFilters((current) => ({ ...current, sort: (event.target.value || undefined) as JournalListQuery["sort"] }))}
                  value={filters.sort ?? initialQuery.sort ?? "name"}
                />
                <SelectField
                  label="Order"
                  options={[
                    { value: "asc", label: "Ascending" },
                    { value: "desc", label: "Descending" },
                  ]}
                  onChange={(event) => setFilters((current) => ({ ...current, order: (event.target.value || undefined) as JournalListQuery["order"] }))}
                  value={filters.order ?? initialQuery.order ?? "asc"}
                />
              </div>
            </details>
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
