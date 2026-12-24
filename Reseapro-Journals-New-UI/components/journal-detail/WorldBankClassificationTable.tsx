"use client";

import { useState } from "react";
import Image from "next/image";
import { PrimaryButton } from "@/assets/buttons";
import { InputField, SelectField } from "@/assets/textbox";
import SearchIcon from "@/assets/icons/journal-icon/search_icon.svg";
import DownloadIcon from "@/assets/icons/button-icon/download.svg";
import DropdownIcon from "@/assets/icons/textbox-icon/dropdown.svg";
import { Table, type TableColumn } from "@/assets/table";
import styles from "./world-bank-classification-table.module.css";

type ClassificationRow = {
  classification: string;
  incomePerCapita: string;
  countries: string;
};

const columns: TableColumn<ClassificationRow>[] = [
  { key: "classification", header: "World Bank classification" },
  { key: "incomePerCapita", header: "GNI per capita" },
  { key: "countries", header: "Countries" },
];

const defaultRows: ClassificationRow[] = [
  { classification: "Low income", incomePerCapita: "", countries: "" },
  { classification: "Lower-middle income", incomePerCapita: "", countries: "" },
  { classification: "Upper-middle income", incomePerCapita: "", countries: "" },
  { classification: "High income", incomePerCapita: "", countries: "" },
];

export default function WorldBankClassificationTable({
  rows = defaultRows,
}: {
  rows?: ClassificationRow[];
}) {
  const [search, setSearch] = useState("");
  const normalizedSearch = search.trim().toLowerCase();
  const visibleRows = rows.filter((row) => {
    return !normalizedSearch
      || Object.values(row).some((value) => value.toLowerCase().includes(normalizedSearch));
  });

  function downloadCsv() {
    const csvRows = [
      ["World Bank classification", "GNI per capita", "Countries"].map((value) => `"${value}"`).join(","),
      ...visibleRows.map((row) =>
        [row.classification, row.incomePerCapita, row.countries]
          .map((value) => `"${value.replaceAll('"', '""')}"`)
          .join(",")),
    ];
    const file = new Blob([csvRows.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "world-bank-country-classification.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.searchField}>
          <InputField
            aria-label="Search classifications"
            className={styles.searchInput}
            controlClassName={styles.searchControl}
            inputSize="md"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by country name"
            type="search"
            value={search}
          />
          <Image alt="" aria-hidden="true" className={styles.searchIcon} height={20} src={SearchIcon} width={20} />
        </div>
        <div className={styles.downloadGroup}>
          <div className={styles.filterField}>
            <SelectField
              aria-label="All classifications"
              disabled
              label="All classifications"
              options={[]}
              value=""
              placeholder="All"
            />
            <Image alt="" aria-hidden="true" className={styles.dropdownIcon} height={20} src={DropdownIcon} width={20} />
          </div>
          <PrimaryButton
            className={styles.downloadButton}
            leftIcon={null}
            rightIcon={<Image alt="" aria-hidden="true" height={15} src={DownloadIcon} width={15} />}
            onClick={downloadCsv}
            size="md"
            style={{ backgroundColor: "var(--0466c8)", borderColor: "var(--0466c8)", color: "var(--ffffff)" }}
            type="button"
          >
            Download PDF
          </PrimaryButton>
        </div>
      </div>
      <Table className={styles.tableContainer} columns={columns} rows={visibleRows} />
    </>
  );
}
