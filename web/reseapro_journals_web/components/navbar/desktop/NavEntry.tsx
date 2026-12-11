"use client";

import Image from "next/image";
import Link from "next/link";
import DropdownMenuItem from "@/assets/links/DropdownMenuItem";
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
            <DropdownMenuItem
              href={child.href ?? "#"}
              isActive={false}
              key={child.id ?? `${child.label}-${index}`}
              label={child.label}
              onClick={onLinkClick}
            />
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
