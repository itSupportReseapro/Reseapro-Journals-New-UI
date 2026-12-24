"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./button.module.css";
import type { ButtonSize } from "./types";

type ButtonBaseProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  loading?: boolean;
  size?: ButtonSize;
  variant: "icon" | "tertiary" | "secondary" | "primary";
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

const variantClasses = {
  icon: styles.iconButton,
  tertiary: styles.tertiary,
  secondary: styles.secondary,
  primary: styles.primary,
} as const;

export default function ButtonBase({
  children,
  className = "",
  disabled = false,
  loading = false,
  size = "md",
  type = "button",
  variant,
  leadingIcon,
  trailingIcon,
  ...buttonProps
}: ButtonBaseProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      {...buttonProps}
      aria-busy={loading || undefined}
      className={`${styles.button} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim()}
      disabled={isDisabled}
      type={type}
    >
      {loading ? (
        <span aria-hidden="true" className={styles.spinner} />
      ) : (
        leadingIcon && <span className={styles.icon}>{leadingIcon}</span>
      )}
      {children}
      {!loading && trailingIcon && (
        <span className={`${styles.icon} ${styles.trailingIcon}`}>
          {trailingIcon}
        </span>
      )}
    </button>
  );
}
