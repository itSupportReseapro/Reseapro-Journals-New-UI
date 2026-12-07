"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { JournalCard } from "@/assets/cards";
import { IconButton, PrimaryButton } from "@/assets/buttons";
import { InputField, SelectField } from "@/assets/textbox";
import SearchIcon from "@/assets/icons/journal-icon/search_icon.svg";
import ArrowIcon from "@/assets/icons/button-icon/arrow-up-right-white.svg";
import SiteFooter from "@/components/site-footer/SiteFooter";
import { useJournals } from "@/hooks/journals/useJournals";
import { useJournalMasters } from "@/hooks/journals/useJournalMasters";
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
  const [filters, setFilters] = useState<Pick<JournalListQuery, "subject_id" | "access_type" | "publication_frequency_id" | "indexing_service_id" | "accepts_submissions" | "sort" | "order">>({});
  const masters = useJournalMasters();
  const journalQuery: JournalListQuery = {
    ...initialQuery,
    q: query.trim() || undefined,
    subject_id: filters.subject_id,
    access_type: filters.access_type,
    publication_frequency_id: filters.publication_frequency_id,
    indexing_service_id: filters.indexing_service_id,
    accepts_submissions: filters.accepts_submissions,
    sort: filters.sort ?? initialQuery.sort,
    order: filters.order ?? initialQuery.order,
    offset: initialQuery.offset ?? 0,
  };
  const page = useJournals(journalQuery, initialPage, initialError, initialRetryAfter);

  const availableLetters = new Set(
    page.data
      .map((journal) => journal.title.trim().charAt(0).toUpperCase())
      .filter((letter) => /^[A-Z]$/.test(letter)),
  );
  const selectedLetter = activeLetter === "All" || availableLetters.has(activeLetter)
    ? activeLetter
    : "All";

  const filteredJournals = page.data.filter((journal) =>
    selectedLetter === "All" || journal.title.trim().toUpperCase().startsWith(selectedLetter),
  );
  const selectedSubject = masters.subjects.find((subject) => String(subject.id) === filters.subject_id)?.name;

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
  }

  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}>
          <header className={styles.searchSection}>
            <h1>Showing {page.pagination.total} Journals</h1>
            <form className={styles.searchForm} onSubmit={handleSearch} role="search">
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
              <p className={styles.searchHint}>Search by journal name, subject, or keyword...</p>
            </form>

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

          {masters.apiConfigured ? (
            <details className={styles.filtersDisclosure}>
              <summary>More filters</summary>
              <div className={styles.filters}>
                <SelectField
                  label="Subject"
                  disabled={masters.loading}
                  options={masters.subjects.map((subject) => ({ value: String(subject.id), label: subject.name }))}
                  onChange={(event) => setFilters((current) => ({ ...current, subject_id: event.target.value || undefined }))}
                  placeholder="All subjects"
                  value={filters.subject_id ?? ""}
                />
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
                  label="Publication frequency"
                  disabled={masters.loading}
                  options={masters["publication-frequencies"].map((frequency) => ({ value: String(frequency.id), label: frequency.name }))}
                  onChange={(event) => setFilters((current) => ({ ...current, publication_frequency_id: event.target.value || undefined }))}
                  placeholder="Any frequency"
                  value={filters.publication_frequency_id ?? ""}
                />
                <SelectField
                  label="Indexing service"
                  disabled={masters.loading}
                  options={masters["indexing-services"].map((service) => ({ value: String(service.id), label: service.name }))}
                  onChange={(event) => setFilters((current) => ({ ...current, indexing_service_id: event.target.value || undefined }))}
                  placeholder="Any indexing service"
                  value={filters.indexing_service_id ?? ""}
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
              {masters.error ? (
                <div className={styles.filterError} role="status">
                  <span>Some filter options could not be loaded.</span>
                  <PrimaryButton onClick={masters.retry} size="sm" type="button">Retry</PrimaryButton>
                </div>
              ) : null}
            </details>
          ) : null}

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
                        subject={journal.subject ?? selectedSubject ?? ""}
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
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
