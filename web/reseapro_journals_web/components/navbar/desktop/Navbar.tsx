"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState, type FormEvent } from "react";
import {
  IconButton,
  PrimaryButton,
  SecondaryButton,
} from "@/assets/buttons";
import { InputField } from "@/assets/textbox";
import { VerticalDivider } from "@/assets/dividers";
import SubmitArrowIcon from "@/assets/icons/navbar-icon/arrow-up-right.svg";
import LoginIcon from "@/assets/icons/navbar-icon/login-icon.svg";
import AdvancedSearchIcon from "@/assets/icons/navbar-icon/advance-search.svg";
import CloseIcon from "@/assets/icons/navbar-icon/cross-icon.svg";
import ChevronIcon from "@/assets/icons/navbar-icon/dropdown-arrow.svg";
import InactiveSearchIcon from "@/assets/icons/navbar-icon/search.svg";
import SideMenuIcon from "@/assets/icons/navbar-icon/sidemenu.svg";
import MobileSearchIcon from "@/assets/icons/journal-icon/search_icon.svg";
import ActiveSearchIcon from "@/assets/icons/navbar-icon/search-active.svg";
import ReseaproLogo from "@/assets/branding/navbar/RJ-LOGO.svg";
import styles from "./navbar.module.css";
import type { NavbarItem, NavbarProps } from "./types";

export const defaultNavigationItems: NavbarItem[] = [
  { id: "about", label: "About", hasDropdown: true },
  { id: "services", label: "Services", hasDropdown: true },
  {
    id: "journals",
    label: "Journals",
    hasDropdown: true,
    children: [{ id: "all-journals", label: "All Journals", href: "/journals" }],
  },
  { id: "blogs", label: "Blogs" },
];

function NavEntry({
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
      <Link className={styles.navEntry} href={item.href}>
        {label}
      </Link>
    );
  }

  return (
    <button className={styles.navEntry} type="button">
      {label}
    </button>
  );
}

export default function Navbar({
  navigationItems = defaultNavigationItems,
  loginLabel = "Login / Register",
  loginHref,
  submitLabel = "Submit Manuscript",
  submitHref,
  advanceSearchLabel = "Advance Search",
  advanceSearchHref,
  searchPlaceholder = "Search here...",
  onSearch,
}: NavbarProps) {
  const pathname = usePathname();
  const navbarRef = useRef<HTMLElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setOpenDropdownId(null);
  }, [pathname]);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent | TouchEvent) {
      const target = event.target;
      if (!(target instanceof Node)) {
        return;
      }

      if (!navbarRef.current?.contains(target)) {
        setOpenDropdownId(null);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, []);

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    if (onSearch) {
      event.preventDefault();
      onSearch(query);
    }
  }

  function navigateTo(href?: string) {
    if (href) window.location.assign(href);
  }

  return (
    <header className={styles.navbar} ref={navbarRef}>
      <div className={styles.mainRow}>
        <div className={styles.mainInner}>
          <div className={styles.brandAndNav}>
            <Link className={styles.logo} href="/" aria-label="Reseapro Journals home">
              <Image
                className={styles.logoImage}
                src={ReseaproLogo}
                width={190}
                height={36}
                alt=""
                priority
              />
            </Link>

            <nav className={styles.navigation} aria-label="Main navigation">
              <div className={styles.navItems}>
                {navigationItems.map((item, index) => {
                  const dropdownId = item.id ?? `${item.label}-${index}`;

                  return (
                  <Fragment key={item.id ?? `${item.label}-${index}`}>
                    <span className={styles.navItemSlot}>
                      <NavEntry
                        isOpen={openDropdownId === dropdownId}
                        item={item}
                        onDropdownToggle={(isOpen) => {
                          setOpenDropdownId(isOpen ? dropdownId : null);
                        }}
                        onLinkClick={() => setOpenDropdownId(null)}
                      />
                    </span>
                    <VerticalDivider className={styles.navDivider} />
                  </Fragment>
                  );
                })}
                <span className={styles.searchSlot}>
                  <button
                    aria-expanded={searchOpen}
                    className={`${styles.searchToggle} ${searchOpen ? styles.searchActive : ""}`}
                    onClick={() => setSearchOpen((open) => !open)}
                    type="button"
                  >
                    <span>Search</span>
                    <Image
                      src={searchOpen ? ActiveSearchIcon : InactiveSearchIcon}
                      width={16}
                      height={16}
                      alt=""
                      aria-hidden="true"
                    />
                  </button>
                </span>
              </div>
            </nav>
          </div>

          <div className={styles.actions}>
            <SecondaryButton
              className={styles.loginButton}
              leftIcon={<Image src={LoginIcon} width={20} height={20} alt="" />}
              onClick={() => navigateTo(loginHref)}
              size="md"
            >
              {loginLabel}
            </SecondaryButton>
            <PrimaryButton
              className={styles.submitButton}
              leftIcon={null}
              onClick={() => navigateTo(submitHref)}
              rightIcon={<Image src={SubmitArrowIcon} width={20} height={20} alt="" />}
              size="md"
            >
              {submitLabel}
            </PrimaryButton>
          </div>

          <div className={styles.mobileActions}>
            <button aria-label="Search" className={styles.mobileSearchButton} onClick={() => setSearchOpen((open) => !open)} type="button">
              <Image src={MobileSearchIcon} width={24} height={24} alt="" aria-hidden="true" />
            </button>
            <button aria-expanded={mobileMenuOpen} aria-label="Open menu" className={styles.mobileMenuButton} onClick={() => setMobileMenuOpen((open) => !open)} type="button">
              <Image src={SideMenuIcon} width={24} height={24} alt="" aria-hidden="true" />
            </button>
          </div>

        </div>
      </div>

      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <nav aria-label="Mobile navigation" className={styles.mobileNavigation}>
            {navigationItems.map((item, index) => {
              const dropdownId = item.id ?? `${item.label}-${index}`;

              return (
                <NavEntry
                  isOpen={openDropdownId === dropdownId}
                  item={item}
                  key={item.id ?? `${item.label}-${index}`}
                  onDropdownToggle={(isOpen) => {
                    setOpenDropdownId(isOpen ? dropdownId : null);
                  }}
                  onLinkClick={() => {
                    setOpenDropdownId(null);
                    setMobileMenuOpen(false);
                  }}
                />
              );
            })}
          </nav>
          <div className={styles.mobileMenuActions}>
            <SecondaryButton className={styles.loginButton} leftIcon={<Image src={LoginIcon} width={20} height={20} alt="" />} onClick={() => navigateTo(loginHref)} size="md">{loginLabel}</SecondaryButton>
            <PrimaryButton className={styles.submitButton} leftIcon={null} onClick={() => navigateTo(submitHref)} rightIcon={<Image src={SubmitArrowIcon} width={20} height={20} alt="" />} size="md">{submitLabel}</PrimaryButton>
            <SecondaryButton className={styles.advanceButton} leftIcon={<Image src={AdvancedSearchIcon} width={20} height={20} alt="" />} onClick={() => navigateTo(advanceSearchHref)} rightIcon={null} size="md">{advanceSearchLabel}</SecondaryButton>
          </div>
        </div>
      )}

      <div
        aria-hidden={!searchOpen}
        className={`${styles.searchPanel} ${searchOpen ? styles.searchPanelOpen : ""}`}
        inert={!searchOpen}
      >
        <div className={styles.searchPanelInner}>
          <form action="/search" className={styles.searchForm} method="get" onSubmit={handleSearchSubmit}>
            <InputField
              aria-label={searchPlaceholder}
              className={styles.searchInput}
              controlClassName={styles.searchInputControl}
              inputSize="sm"
              name="q"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              value={query}
            />
            <IconButton
              aria-label="Submit search"
              className={styles.searchSubmit}
              size="md"
              type="submit"
            />
            <SecondaryButton
              className={styles.advanceButton}
              leftIcon={<Image src={AdvancedSearchIcon} width={20} height={20} alt="" />}
              onClick={() => navigateTo(advanceSearchHref)}
              rightIcon={null}
              size="md"
            >
              {advanceSearchLabel}
            </SecondaryButton>
            <button
              aria-label="Close search"
              className={styles.closeSearch}
              onClick={() => setSearchOpen(false)}
              type="button"
            >
              <Image src={CloseIcon} width={13} height={13} alt="" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
