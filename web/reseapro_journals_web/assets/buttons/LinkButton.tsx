import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./button.module.css";
import type { ButtonSize } from "./types";

export type LinkButtonVariant = "primary" | "secondary" | "outline" | "text";

export type LinkButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  endIcon?: ReactNode;
  startIcon?: ReactNode;
  arrowAnimation?: boolean | "right";
  fullWidth?: boolean;
  size?: ButtonSize;
  variant?: LinkButtonVariant;
};

const variantClasses: Record<LinkButtonVariant, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  outline: styles.secondary,
  text: styles.tertiary,
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

export default function LinkButton({
  arrowAnimation = false,
  children,
  className = "",
  endIcon,
  fullWidth = false,
  href,
  size = "md",
  startIcon,
  variant = "primary",
}: LinkButtonProps) {
  const arrowClass = arrowAnimation
    ? ` button__icon--arrow${arrowAnimation === "right" ? " button__icon--arrow-right" : ""}`
    : "";
  const classes = [
    styles.button,
    styles.link,
    variantClasses[variant],
    sizeClasses[size],
    "button",
    `button--${variant}`,
    `button--${size}`,
    fullWidth ? "button--full-width" : "",
    className,
  ].filter(Boolean).join(" ");

  return (
    <Link className={classes} href={href}>
      {startIcon ? <span className={`${styles.icon} button__icon`}>{startIcon}</span> : null}
      <span className="button__label">{children}</span>
      {endIcon ? (
        <span className={`${styles.icon} ${styles.trailingIcon} button__icon${arrowClass}`}>
          {endIcon}
        </span>
      ) : null}
    </Link>
  );
}
