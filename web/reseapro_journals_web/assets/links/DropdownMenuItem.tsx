import Link from "next/link";
import type { MouseEventHandler } from "react";
import styles from "./dropdown-menu-item.module.css";

type DropdownMenuItemProps = {
  href: string;
  isActive: boolean;
  label: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  className?: string;
};

export default function DropdownMenuItem({
  href,
  isActive,
  label,
  onClick,
  className,
}: DropdownMenuItemProps) {
  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      className={className ?? `${styles.item} ${isActive ? styles.active : ""}`}
      href={href}
      onClick={onClick}
    >
      {label}
    </Link>
  );
}
