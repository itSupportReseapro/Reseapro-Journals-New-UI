"use client";

import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { type FormEvent } from "react";
import { IconButton } from "@/assets/buttons";
import { Form } from "@/assets/forms";
import { InputField } from "@/assets/textbox";
import DesignSelect from "@/assets/inputs/select/DesignSelect";
import FilterAccessIcon from "@/assets/icons/navbar-icon/filter-access.svg";
import FilterOrderIcon from "@/assets/icons/navbar-icon/filter-order.svg";
import FilterSortIcon from "@/assets/icons/navbar-icon/filter-sort.svg";
import FilterSubmissionsIcon from "@/assets/icons/navbar-icon/filter-submissions.svg";
import { useJournalAlphabetFilter } from "./JournalAlphabetFilterContext";
import type { JournalListQuery } from "@/lib/journals/public-api-types";
import styles from "./desktop/navbar.module.css";
import type { NavbarProps } from "./desktop/types";

const alphabet = ["All", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

type SearchFilters = {
  access_type: JournalListQuery["access_type"] | "";
  accepts_submissions: JournalListQuery["accepts_submissions"] | "";
  sort: JournalListQuery["sort"] | "";
  order: JournalListQuery["order"] | "";
};

function getOption<T extends string>(value: string | null, options: readonly T[]): T | "" {
  return value && options.includes(value as T) ? value as T : "";
}

export default function JournalSearchForm({
  searchPlaceholder,
  onSearch,
  supportsJournalFilters,
}: Pick<NavbarProps, "searchPlaceholder" | "onSearch"> & {
  supportsJournalFilters: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const {
    activeLetter,
    availableLetters,
    setActiveLetter,
  } = useJournalAlphabetFilter();
  const filters: SearchFilters = {
    access_type: getOption(searchParams.get("access_type"), ["open_access", "closed_access", "hybrid"] as const),
    accepts_submissions: getOption(searchParams.get("accepts_submissions"), ["true", "false"] as const),
    sort: getOption(searchParams.get("sort"), ["name", "short_name", "journal_code", "established_year"] as const) || "name",
    order: getOption(searchParams.get("order"), ["asc", "desc"] as const) || "asc",
  };
  const selectedLetter = activeLetter === "All"
    || availableLetters === null
    || availableLetters.has(activeLetter)
    ? activeLetter
    : "All";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!onSearch) return;
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = formData.get("q");
    onSearch(typeof query === "string" ? query : "");
  }

  return (
    <Form action="/journals" className={styles.searchForm} method="get" onSubmit={handleSubmit} role="search">
      <InputField
        aria-label={searchPlaceholder ?? "Search journals"}
        className={styles.searchInput}
        controlClassName={styles.searchInputControl}
        defaultValue={searchParams.get("q") ?? ""}
        inputSize="sm"
        maxLength={100}
        name="q"
        placeholder={searchPlaceholder ?? "Search by journal name, subject, or keyword..."}
      />
      <IconButton aria-label="Submit search" className={styles.searchSubmit} size="md" type="submit" />
      <div aria-label="Journal filters" className={styles.filterIcons} role="group">
        <DesignSelect
          aria-label="Access type"
          className={styles.filterIconSelect}
          controlClassName={styles.filterIconTrigger}
          defaultValue={filters.access_type}
          iconOnly
          label="Access type"
          menuWidth="content"
          name="access_type"
          options={[
            { value: "", label: "Any access type" },
            { value: "open_access", label: "Open Access" },
            { value: "closed_access", label: "Closed Access" },
            { value: "hybrid", label: "Hybrid" },
          ]}
          triggerIcon={<Image alt="" aria-hidden="true" height={36} src={FilterAccessIcon} width={36} />}
        />
        {supportsJournalFilters ? (
          <DesignSelect
            aria-label="Accepts submissions"
            className={styles.filterIconSelect}
            controlClassName={styles.filterIconTrigger}
            defaultValue={filters.accepts_submissions}
            iconOnly
            label="Accepts submissions"
            menuWidth="content"
            name="accepts_submissions"
            options={[{ value: "", label: "Any" }, { value: "true", label: "Yes" }, { value: "false", label: "No" }]}
            triggerIcon={<Image alt="" aria-hidden="true" height={36} src={FilterSubmissionsIcon} width={36} />}
          />
        ) : null}
        <DesignSelect
          aria-label="Sort by"
          className={styles.filterIconSelect}
          controlClassName={styles.filterIconTrigger}
          defaultValue={filters.sort}
          iconOnly
          label="Sort by"
          menuWidth="content"
          name="sort"
          options={[
            { value: "name", label: "Journal name" },
            { value: "short_name", label: "Short name" },
            { value: "journal_code", label: "Journal code" },
            { value: "established_year", label: "Established year" },
          ]}
          triggerIcon={<Image alt="" aria-hidden="true" height={36} src={FilterSortIcon} width={36} />}
        />
        <DesignSelect
          aria-label="Order"
          className={styles.filterIconSelect}
          controlClassName={styles.filterIconTrigger}
          defaultValue={filters.order}
          iconOnly
          label="Order"
          menuWidth="content"
          name="order"
          options={[{ value: "asc", label: "Ascending" }, { value: "desc", label: "Descending" }]}
          triggerIcon={<Image alt="" aria-hidden="true" height={36} src={FilterOrderIcon} width={36} />}
        />
      </div>
      <div className={`${styles.advancedFiltersPanel} ${styles.advancedFiltersPanelOpen}`}>
        <div className={styles.advancedFilters}>
          {pathname === "/journals" ? (
            <nav aria-label="Filter journals by first letter" className={styles.journalAlphabet}>
              {alphabet.map((letter) => (
                <IconButton
                  aria-pressed={selectedLetter === letter}
                  className={`${styles.journalLetter} ${selectedLetter === letter ? styles.journalLetterActive : ""}`}
                  disabled={letter !== "All" && availableLetters !== null && !availableLetters.has(letter)}
                  key={letter}
                  label={letter === "All" ? "Show all journals" : `Filter journals starting with ${letter}`}
                  onClick={() => setActiveLetter(letter)}
                  type="button"
                  icon={null}
                  text={letter}
                />
              ))}
            </nav>
          ) : null}
        </div>
      </div>
    </Form>
  );
}
