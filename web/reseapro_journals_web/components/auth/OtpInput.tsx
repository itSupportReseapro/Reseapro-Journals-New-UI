"use client";

import { useRef, type ChangeEvent, type ClipboardEvent, type KeyboardEvent } from "react";
import styles from "./auth.module.css";

type OtpInputProps = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  error?: string;
};

export default function OtpInput({ value, onChange, length = 6, error }: OtpInputProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  function setDigit(index: number, digit: string) {
    const digits = Array.from({ length }, (_, position) => value[position] ?? "");
    digits[index] = digit;
    onChange(digits.join("").slice(0, length));
  }

  function distributeDigits(startIndex: number, digits: string) {
    const cleanDigits = digits.replace(/\D/g, "").slice(0, length - startIndex);
    if (!cleanDigits) return;

    const nextDigits = Array.from({ length }, (_, position) => value[position] ?? "");
    cleanDigits.split("").forEach((digit, offset) => {
      nextDigits[startIndex + offset] = digit;
    });
    onChange(nextDigits.join("").slice(0, length));

    const filledThroughIndex = startIndex + cleanDigits.length - 1;
    if (filledThroughIndex >= length - 1) {
      inputRefs.current[length - 1]?.blur();
      return;
    }

    const nextIndex = startIndex + cleanDigits.length;
    inputRefs.current[nextIndex]?.focus();
  }

  function handleChange(index: number, event: ChangeEvent<HTMLInputElement>) {
    distributeDigits(index, event.target.value);
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    distributeDigits(index, event.clipboardData.getData("text"));
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace") {
      event.preventDefault();
      if (value[index]) {
        setDigit(index, "");
      } else if (index > 0) {
        setDigit(index - 1, "");
        inputRefs.current[index - 1]?.focus();
      }
    } else if (event.key === "Delete") {
      event.preventDefault();
      setDigit(index, "");
    } else if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  }

  return (
    <div className={styles.otpGroup}>
      <div className={styles.otpRow} role="group" aria-label="Verification code">
        {Array.from({ length }, (_, index) => (
          <input
            key={index}
            ref={(input) => {
              inputRefs.current[index] = input;
            }}
            className={styles.otpInput}
            aria-label={`Code digit ${index + 1}`}
            aria-invalid={error ? true : undefined}
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            value={value[index] ?? ""}
            onChange={(event) => handleChange(index, event)}
            onPaste={(event) => handlePaste(index, event)}
            onKeyDown={(event) => handleKeyDown(index, event)}
          />
        ))}
      </div>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
