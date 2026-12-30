import type { SelectHTMLAttributes } from "react";
import DesignSelect from "../inputs/select/DesignSelect";

export type SelectFieldOption = {
  value: string;
  label: string;
};

export type SelectFieldProps = Pick<SelectHTMLAttributes<HTMLSelectElement>, "aria-label" | "disabled" | "name"> & {
  label: string;
  options: SelectFieldOption[];
  placeholder?: string;
  id?: string;
  value?: string;
  defaultValue?: string;
  className?: string;
  controlClassName?: string;
};

export default function SelectField({
  label,
  options,
  placeholder = "All",
  id,
  value,
  defaultValue,
  className,
  controlClassName,
  ...selectProps
}: SelectFieldProps) {
  return <DesignSelect
    {...selectProps}
    className={className}
    controlClassName={controlClassName}
    defaultValue={defaultValue}
    id={id}
    label={label}
    options={[{ value: "", label: placeholder }, ...options]}
    value={value}
  />;
}
