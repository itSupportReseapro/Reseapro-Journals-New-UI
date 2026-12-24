import { useId, type SelectHTMLAttributes } from "react";
import styles from "./select-field.module.css";

export type SelectFieldOption = {
  value: string;
  label: string;
};

export type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> & {
  label: string;
  options: SelectFieldOption[];
  placeholder?: string;
};

export default function SelectField({
  label,
  options,
  placeholder = "All",
  id,
  ...selectProps
}: SelectFieldProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <label className={styles.field} htmlFor={selectId}>
      <span className={styles.label}>{label}</span>
      <select {...selectProps} className={styles.select} id={selectId}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}
