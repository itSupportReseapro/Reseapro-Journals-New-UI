"use client";

import Image from "next/image";
import Link from "next/link";
import ChevronIcon from "@/assets/icons/navbar-icon/dropdown-arrow.svg";
import styles from "./navbar.module.css";
import type { NavbarItem } from "./types";

export default function NavEntry({
  item,
  isOpen = false,
  onDropdownToggle,
  onLinkClick,
}: {
  item: NavbarItem;
  isOpen?: boolean;
  onDropdownToggle?: (isOpen: boolean) => void;
  onLinkClick?: () => void;
}) {
  const label = (
    <>
      <span>{item.label}</span>
      {item.hasDropdown && (
        <Image src={ChevronIcon} width={13} height={8} alt="" aria-hidden="true" />
      )}
    </>
  );

  if (item.hasDropdown || item.children?.length) {
    return (
      <details
        className={styles.dropdown}
        onToggle={(event) => onDropdownToggle?.(event.currentTarget.open)}
        open={isOpen}
      >
        <summary className={styles.navEntry}>{label}</summary>
        <div className={styles.dropdownMenu}>
          <p className={styles.dropdownTitle}>{item.label}</p>
          {item.children?.map((child, index) => (
            <Link
              className={styles.dropdownLink}
              href={child.href ?? "#"}
              key={child.id ?? `${child.label}-${index}`}
              onClick={onLinkClick}
            >
              {child.label}
            </Link>
          ))}
        </div>
      </details>
    );
  }

  if (item.href) {
    return (
      <Link className={styles.navEntry} href={item.href} onClick={onLinkClick}>
        {label}
      </Link>
    );
  }

  return (
    <button className={styles.navEntry} onClick={onLinkClick} type="button">
      {label}
    </button>
  );
}
