import { Table, type TableColumn } from "@/assets/table";

type ClassificationRow = {
  classification: string;
  countries: string;
};

const columns: TableColumn<ClassificationRow>[] = [
  { key: "classification", header: "World Bank classification" },
  { key: "countries", header: "Countries" },
];

const rows: ClassificationRow[] = [
  { classification: "Low income", countries: "" },
  { classification: "Lower-middle income", countries: "" },
  { classification: "Upper-middle income", countries: "" },
  { classification: "High income", countries: "" },
];

export default function WorldBankClassificationTable() {
  return <Table caption="Classification of Countries According to the World Bank" columns={columns} rows={rows} />;
}
