import type { ReactNode } from "react";
import styles from "./table.module.css";

export type TableColumn<T> = {
  key: string;
  header: ReactNode;
  render?: (row: T) => ReactNode;
};

export type TableProps<T> = {
  columns: TableColumn<T>[];
  rows: T[];
  getRowKey?: (row: T, index: number) => string | number;
  caption?: string;
  className?: string;
};

export default function Table<T>({ columns, rows, getRowKey, caption, className }: TableProps<T>) {
  return (
    <div className={[styles.container, className].filter(Boolean).join(" ")}>
      <table className={styles.table}>
        {caption ? <caption>{caption}</caption> : null}
        <thead>
          <tr className={styles.row}>
            {columns.map((column) => (
              <th key={column.key} scope="col">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr className={styles.row} key={getRowKey?.(row, index) ?? index}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render ? column.render(row) : String((row as Record<string, unknown>)[column.key] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
