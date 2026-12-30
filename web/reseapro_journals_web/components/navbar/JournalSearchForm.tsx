"use client";

import Image from "next/image";
import { useId, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { IconButton, SecondaryButton } from "@/assets/buttons";
import { Form } from "@/assets/forms";
import { InputField } from "@/assets/textbox";
import DesignSelect from "@/assets/inputs/select/DesignSelect";
import AdvancedSearchIcon from "@/assets/icons/navbar-icon/advance-search.svg";
import CloseIcon from "@/assets/icons/navbar-icon/cross-icon.svg";
import type { JournalListQuery } from "@/lib/journals/public-api-types";
import styles from "./desktop/navbar.module.css";
import type { NavbarProps } from "./desktop/types";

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
  advanceSearchLabel,
  onSearch,
  onClose,
  supportsJournalFilters,
}: Pick<NavbarProps, "searchPlaceholder" | "advanceSearchLabel" | "onSearch"> & {
  onClose: () => void;
  supportsJournalFilters: boolean;
}) {
  const searchParams = useSearchParams();
  const filtersId = useId();
  const [manualAdvancedOpen, setManualAdvancedOpen] = useState<boolean | null>(null);
  const filters: SearchFilters = {
    access_type: getOption(searchParams.get("access_type"), ["open_access", "closed_access", "hybrid"] as const),
    accepts_submissions: getOption(searchParams.get("accepts_submissions"), ["true", "false"] as const),
    sort: getOption(searchParams.get("sort"), ["name", "short_name", "journal_code", "established_year"] as const) || "name",
    order: getOption(searchParams.get("order"), ["asc", "desc"] as const) || "asc",
  };
  const hasAdvancedFilters = ["access_type", "accepts_submissions", "sort", "order"]
    .some((key) => searchParams.has(key));
  const advancedOpen = manualAdvancedOpen ?? hasAdvancedFilters;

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
      <SecondaryButton
        aria-controls={filtersId}
        aria-expanded={advancedOpen}
        className={styles.advanceButton}
        leftIcon={<Image src={AdvancedSearchIcon} width={20} height={20} alt="" />}
        onClick={() => setManualAdvancedOpen((open) => !(open ?? hasAdvancedFilters))}
        rightIcon={null}
        size="md"
        type="button"
      >
        {advanceSearchLabel ?? "Advance Search"}
      </SecondaryButton>
      <button aria-label="Close search" className={styles.closeSearch} onClick={onClose} type="button">
        <Image src={CloseIcon} width={13} height={13} alt="" aria-hidden="true" />
      </button>
      <div
        aria-hidden={!advancedOpen}
        className={`${styles.advancedFiltersPanel} ${advancedOpen ? styles.advancedFiltersPanelOpen : ""}`}
        id={filtersId}
        inert={!advancedOpen}
      >
        <div className={styles.advancedFilters}>
          <DesignSelect
            defaultValue={filters.access_type}
            disabled={!advancedOpen}
            label="Access type"
            name="access_type"
            options={[
              { value: "", label: "Any access type" },
              { value: "open_access", label: "Open Access" },
              { value: "closed_access", label: "Closed Access" },
              { value: "hybrid", label: "Hybrid" },
            ]}
          />
          {supportsJournalFilters ? (
            <>
              <DesignSelect
                defaultValue={filters.accepts_submissions}
                disabled={!advancedOpen}
                label="Accepts submissions"
                name="accepts_submissions"
                options={[{ value: "", label: "Any" }, { value: "true", label: "Yes" }, { value: "false", label: "No" }]}
              />
              <DesignSelect
                defaultValue={filters.sort}
                disabled={!advancedOpen}
                label="Sort by"
                name="sort"
                options={[
                  { value: "name", label: "Journal name" },
                  { value: "short_name", label: "Short name" },
                  { value: "journal_code", label: "Journal code" },
                  { value: "established_year", label: "Established year" },
                ]}
              />
              <DesignSelect
                defaultValue={filters.order}
                disabled={!advancedOpen}
                label="Order"
                name="order"
                options={[{ value: "asc", label: "Ascending" }, { value: "desc", label: "Descending" }]}
              />
            </>
          ) : null}
        </div>
      </div>
    </Form>
  );
}
