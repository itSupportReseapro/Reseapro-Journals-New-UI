"use client";

import Image from "next/image";
import { useId } from "react";
import type { ReactNode } from "react";
import ErrorIcon from "../icons/textbox-icon/error.svg";
import LockIcon from "../icons/textbox-icon/lock.svg";
import SuccessIcon from "../icons/textbox-icon/success.svg";
import styles from "./input-field.module.css";
import type { InputFieldProps, InputFieldStatus } from "./types";

const statusClasses: Record<InputFieldStatus, string> = {
  default: "",
  error: styles.statusError,
  success: styles.statusSuccess,
  loading: styles.statusLoading,
};

const messageClasses: Record<InputFieldStatus, string> = {
  default: "",
  error: styles.messageError,
  success: styles.messageSuccess,
  loading: styles.messageLoading,
};

const sizeClasses = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
} as const;

const previewClasses = {
  hover: styles.previewHover,
  focused: styles.previewFocused,
} as const;

function renderLabelText(label: string) {
  if (!label.includes("*")) {
    return label;
  }

  const parts = label.split("*");

  return parts.flatMap((part, index) => {
    const nodes: ReactNode[] = [part];

    if (index < parts.length - 1) {
      nodes.push(
        <span key={`asterisk-${index}`} className={styles.requiredAsterisk} aria-hidden="true">
          *
        </span>,
      );
    }

    return nodes;
  });
}

export default function InputField({
  id,
  label,
  helperText,
  status = "default",
  statusMessage,
  previewState,
  inputSize = "md",
  className = "",
  controlClassName = "",
  endAdornment,
  disabled = false,
  readOnly = false,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...inputProps
}: InputFieldProps) {
  const generatedId = useId();
  const inputId = id ?? `input-${generatedId}`;
  const message = statusMessage ?? helperText;
  const messageId = message ? `${inputId}-message` : undefined;
  const describedBy = [ariaDescribedBy, messageId].filter(Boolean).join(" ");
  const previewClass = previewState ? previewClasses[previewState] : "";
  const sizeClass = sizeClasses[inputSize];

  return (
    <div className={`${styles.field} ${previewClass} ${className}`.trim()}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {renderLabelText(label)}
        </label>
      )}
      <div
        className={`${styles.control} ${statusClasses[status]} ${sizeClass} ${disabled ? styles.disabled : ""} ${readOnly ? styles.readOnly : ""} ${controlClassName}`.trim()}
      >
        <input
          {...inputProps}
          id={inputId}
          aria-busy={status === "loading" || undefined}
          aria-describedby={describedBy || undefined}
          aria-invalid={status === "error" ? true : ariaInvalid}
          disabled={disabled}
          readOnly={readOnly}
          className={styles.input}
        />
        {endAdornment}
        {status === "error" && (
          <Image className={styles.statusIcon} src={ErrorIcon} alt="" aria-hidden="true" />
        )}
        {status === "success" && (
          <Image className={styles.statusIcon} src={SuccessIcon} alt="" aria-hidden="true" />
        )}
        {readOnly && (
          <Image className={styles.statusIcon} src={LockIcon} alt="" aria-hidden="true" />
        )}
        {status === "loading" && <span className={styles.spinner} aria-hidden="true" />}
      </div>
      {message && (
        <p id={messageId} className={`${styles.message} ${messageClasses[status]}`}>
          {message}
        </p>
      )}
    </div>
  );
}
