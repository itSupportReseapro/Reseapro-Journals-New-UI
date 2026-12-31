"use client";

import Image from "next/image";
import Link from "next/link";
import DropdownMenuItem from "@/assets/links/DropdownMenuItem";
import selectStyles from "@/assets/inputs/select/design-select.module.css";
import ChevronIcon from "@/assets/icons/navbar-icon/dropdown-arrow.svg";
import styles from "./navbar.module.css";
import type { NavbarItem } from "./types";

export default function NavEntry({
  item,
  isOpen = false,
  groupName,
  onDropdownToggle,
  onLinkClick,
  activePathname,
  activeHash,
}: {
  item: NavbarItem;
  isOpen?: boolean;
  groupName?: string;
  onDropdownToggle?: (isOpen: boolean) => void;
  onLinkClick?: () => void;
  activePathname?: string | null;
  activeHash?: string;
}) {
  function isCurrentHref(href: string) {
    if (!activePathname || href === "#") return false;
    if (href.startsWith("#")) return activeHash === href;

    const [hrefPath, hrefFragment] = href.split("#", 2);
    if (hrefFragment && activeHash !== `#${hrefFragment}`) return false;

    const path = hrefPath.split("?")[0];
    return activePathname === path || activePathname.startsWith(`${path}/`);
  }

  const label = (
    <>
      <span>{item.label}</span>
      {item.hasDropdown && (
        <Image src={ChevronIcon} width={13} height={8} alt="" aria-hidden="true" />
      )}
    </>
  );

  if (item.hasDropdown || item.children?.length) {
    const isActive = Boolean(item.href && isCurrentHref(item.href))
      || Boolean(item.children?.some((child) => isCurrentHref(child.href ?? "#")));

    return (
      <details
        className={styles.dropdown}
        name={groupName}
        onToggle={(event) => onDropdownToggle?.(event.currentTarget.open)}
        open={isOpen}
      >
        <summary
          aria-current={isActive ? "page" : undefined}
          className={`${styles.navEntry} ${isActive ? styles.activeNavEntry : ""}`}
        >
          {label}
        </summary>
        <div className={`${styles.dropdownMenu} ${selectStyles.menu} ${selectStyles.menuContent}`}>
          {item.children?.map((child, index) => (
            <DropdownMenuItem
              href={child.href ?? "#"}
              isActive={isCurrentHref(child.href ?? "#")}
              key={child.id ?? `${child.label}-${index}`}
              label={child.label}
              className={`${selectStyles.option} ${isCurrentHref(child.href ?? "#") ? selectStyles.selected : ""}`}
              onClick={onLinkClick}
            />
          ))}
        </div>
      </details>
    );
  }

  if (item.href) {
    const isActive = isCurrentHref(item.href);
    return (
      <Link
        aria-current={isActive ? "page" : undefined}
        className={`${styles.navEntry} ${isActive ? styles.activeNavEntry : ""}`}
        href={item.href}
        onClick={onLinkClick}
      >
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
