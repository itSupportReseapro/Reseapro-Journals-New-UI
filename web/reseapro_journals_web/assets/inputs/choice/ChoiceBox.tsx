"use client";

import type { InputHTMLAttributes, ReactNode } from "react";
import styles from "./choice-box.module.css";

type ChoiceBoxProps = InputHTMLAttributes<HTMLInputElement> & { label?: ReactNode; previewState?: "hover" | "focused" };

export function DesignCheckbox({ label, previewState, ...props }: ChoiceBoxProps) {
  return <label className={`${styles.choice} ${previewState ? styles[previewState] : ""}`}><input {...props} type="checkbox" /><span className={styles.checkboxMark} /><span>{label}</span></label>;
}

export function DesignRadio({ label, previewState, ...props }: ChoiceBoxProps) {
  return <label className={`${styles.choice} ${previewState ? styles[previewState] : ""}`}><input {...props} type="radio" /><span className={styles.radioMark} /><span>{label}</span></label>;
}
