import Link from "next/link";
import type { MouseEventHandler } from "react";
import styles from "./dropdown-menu-item.module.css";

type DropdownMenuItemProps = {
  href: string;
  isActive: boolean;
  label: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export default function DropdownMenuItem({
  href,
  isActive,
  label,
  onClick,
}: DropdownMenuItemProps) {
  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      className={`${styles.item} ${isActive ? styles.active : ""}`}
      href={href}
      onClick={onClick}
    >
      {label}
    </Link>
  );
}
