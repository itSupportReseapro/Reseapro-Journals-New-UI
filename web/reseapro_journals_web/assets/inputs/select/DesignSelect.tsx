"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import DropdownIcon from "@/assets/icons/textbox-icon/dropdown.svg";
import styles from "./design-select.module.css";

type DesignSelectProps = {
  id?: string;
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
  children: ReactNode;
  previewState?: "hover" | "focused";
  status?: "default" | "error" | "success" | "disabled";
  statusMessage?: string;
  disabled?: boolean;
};
type Option = { value: string; label: string };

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

export default function DesignSelect({ id, label, value = "", onChange, children, previewState, status = "default", statusMessage, disabled = false }: DesignSelectProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const options = useMemo(() => {
    const items = Array.isArray(children) ? children : [children];
    return items.flatMap((child) => {
      if (!child || typeof child !== "object" || !("props" in child)) return [];
      const props = child.props as { value?: string; children?: ReactNode };
      return [{ value: props.value ?? String(props.children ?? ""), label: String(props.children ?? "") } satisfies Option];
    });
  }, [children]);
  const selected = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    function close(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return <div className={`${styles.field} ${previewState ? styles[previewState] : ""}`} ref={wrapperRef}>
    {label ? <label htmlFor={id}>{label}</label> : null}
    <div className={styles.wrapper}>
      <button id={id} type="button" className={`${styles.trigger} ${statusClasses[status]}`} aria-haspopup="listbox" aria-expanded={open} aria-invalid={status === "error" || undefined} disabled={disabled} onClick={() => setOpen((current) => !current)}>
        <span className={!value ? styles.placeholder : ""}>{selected?.label ?? "Select"}</span>
        <Image className={styles.arrow} src={DropdownIcon} alt="" aria-hidden="true" width={20} height={20} />
      </button>
      {open && <div className={styles.menu} role="listbox" aria-label={label}>
        {options.map((option) => <button key={option.value} type="button" role="option" aria-selected={option.value === value} className={`${styles.option} ${option.value === value ? styles.selected : ""}`} onClick={() => { onChange?.(option.value); setOpen(false); }}>{option.label}</button>)}
      </div>}
    </div>
    {statusMessage ? <p className={`${styles.message} ${messageClasses[status]}`}>{statusMessage}</p> : null}
  </div>;
}
