"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import DropdownIcon from "@/assets/icons/textbox-icon/dropdown.svg";
import styles from "./design-select.module.css";

type Option = { value: string; label: string };

type DesignSelectProps = {
  id?: string;
  label?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  children?: ReactNode;
  options?: Option[];
  previewState?: "hover" | "focused";
  status?: "default" | "error" | "success" | "disabled";
  statusMessage?: string;
  disabled?: boolean;
  "aria-label"?: string;
  triggerIcon?: ReactNode | ((value: string) => ReactNode);
  iconOnly?: boolean;
  className?: string;
  controlClassName?: string;
  menuWidth?: "trigger" | "content";
};

const statusClasses = {
  default: "",
  error: styles.statusError,
  success: styles.statusSuccess,
  disabled: styles.statusDisabled,
} as const;

const messageClasses = {
  default: "",
  error: styles.messageError,
  success: styles.messageSuccess,
  disabled: "",
} as const;

export default function DesignSelect({ id, label, name, value, defaultValue = "", onChange, children, options: providedOptions, previewState, status = "default", statusMessage, disabled = false, "aria-label": ariaLabel, triggerIcon, iconOnly = false, className = "", controlClassName = "", menuWidth = "trigger" }: DesignSelectProps) {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const childOptions = useMemo(() => {
    const items = Array.isArray(children) ? children : [children];
    return items.flatMap((child) => {
      if (!child || typeof child !== "object" || !("props" in child)) return [];
      const props = child.props as { value?: string; children?: ReactNode };
      return [{ value: props.value ?? String(props.children ?? ""), label: String(props.children ?? "") } satisfies Option];
    });
  }, [children]);
  const options = providedOptions ?? childOptions;
  const selectedValue = value ?? internalValue;
  const selected = options.find((option) => option.value === selectedValue) ?? options[0];
  const triggerIconContent = typeof triggerIcon === "function" ? triggerIcon(selectedValue) : triggerIcon;

  useEffect(() => {
    function close(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  function selectOption(nextValue: string) {
    if (value === undefined) setInternalValue(nextValue);
    onChange?.(nextValue);
    setOpen(false);
  }

  return <div className={`${styles.field} ${previewState ? styles[previewState] : ""} ${className}`.trim()} ref={wrapperRef}>
    {label ? <label htmlFor={id}>{label}</label> : null}
    <div className={styles.wrapper}>
      <button id={id} type="button" className={`${styles.trigger} ${statusClasses[status]} ${controlClassName}`.trim()} aria-label={ariaLabel ?? label} aria-haspopup="listbox" aria-expanded={open} aria-invalid={status === "error" || undefined} disabled={disabled} onClick={() => setOpen((current) => !current)}>
        {triggerIconContent ? <span className={styles.triggerIcon}>{triggerIconContent}</span> : null}
        <span className={`${!selectedValue ? styles.placeholder : ""} ${iconOnly ? styles.visuallyHidden : ""}`.trim()}>{selected?.label ?? "Select"}</span>
        <Image className={styles.arrow} src={DropdownIcon} alt="" aria-hidden="true" width={20} height={20} />
      </button>
      {name ? <input type="hidden" name={name} value={selectedValue} disabled={disabled} /> : null}
      {open && <div className={`${styles.menu} ${menuWidth === "trigger" ? styles.menuTrigger : styles.menuContent}`} role="listbox" aria-label={label}>
        {options.map((option) => <button key={option.value} type="button" role="option" aria-selected={option.value === selectedValue} className={`${styles.option} ${option.value === selectedValue ? styles.selected : ""}`} onClick={() => selectOption(option.value)}>{option.label}</button>)}
      </div>}
    </div>
    {statusMessage ? <p className={`${styles.message} ${messageClasses[status]}`}>{statusMessage}</p> : null}
  </div>;
}
