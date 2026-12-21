"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { IconButton, SecondaryButton } from "@/assets/buttons";
import { Form } from "@/assets/forms";
import { InputField } from "@/assets/textbox";
import AdvancedSearchIcon from "@/assets/icons/navbar-icon/advance-search.svg";
import CloseIcon from "@/assets/icons/navbar-icon/cross-icon.svg";
import SideMenuIcon from "@/assets/icons/navbar-icon/sidemenu.svg";
import MobileSearchIcon from "@/assets/icons/journal-icon/search_icon.svg";
import ReseaproLogo from "@/assets/branding/navbar/RJ-LOGO.svg";
import MobileMenuDrawer from "../desktop/MobileMenuDrawer";
import { useJournalNavigation } from "../JournalNavigationContext";
import { defaultNavigationItems } from "../desktop/Navbar";
import sharedStyles from "../desktop/navbar.module.css";
import styles from "./mobile-navbar.module.css";
import type { NavbarProps } from "../desktop/types";

export default function MobileNavbar({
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
  const journalNavigation = useJournalNavigation();
  const mobileMenuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const isJournalDetailRoute = Boolean(pathname && /^\/journals\/[^/]+(?:\/.*)?\/?$/.test(pathname));
  const journalHomeHref = pathname?.match(/^\/journals\/[^/]+/)?.[0] ?? "/journals";

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    if (!onSearch) return;
    event.preventDefault();
    onSearch(query);
  }

  function navigateTo(href?: string) {
    if (href) window.location.assign(href);
  }

  return (
    <header className={`${sharedStyles.navbar} ${styles.mobileNavbar}`}>
      <div className={`${sharedStyles.mainRow} ${styles.mobileMainRow}`}>
        <div className={`${sharedStyles.mainInner} ${styles.mobileMainInner}`}>
          <div className={`${sharedStyles.brandAndNav} ${isJournalDetailRoute ? sharedStyles.journalDetailBrandAndNav : ""}`}>
            <Link className={sharedStyles.journalHomeLabel} href={journalHomeHref}>
              Journal Home
            </Link>
            <Link className={sharedStyles.logo} href="/" aria-label="Reseapro Journals home">
              <Image
                className={sharedStyles.logoImage}
                src={ReseaproLogo}
                width={190}
                height={36}
                alt=""
                priority
              />
            </Link>
          </div>
          <div className={sharedStyles.mobileActions}>
            {isJournalDetailRoute ? null : (
              <button
                aria-label="Search"
                className={sharedStyles.mobileSearchButton}
                onClick={() => setSearchOpen((open) => !open)}
                type="button"
              >
                <Image src={MobileSearchIcon} width={24} height={24} alt="" aria-hidden="true" />
              </button>
            )}
            <button
              aria-controls="mobile-navigation-dialog"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className={sharedStyles.mobileMenuButton}
              onClick={() => {
                setSearchOpen(false);
                setMobileMenuOpen((open) => !open);
              }}
              ref={mobileMenuTriggerRef}
              type="button"
            >
              <Image src={SideMenuIcon} width={24} height={24} alt="" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <MobileMenuDrawer
        advanceSearchHref={advanceSearchHref}
        advanceSearchLabel={advanceSearchLabel}
        isOpen={mobileMenuOpen}
        loginHref={loginHref}
        loginLabel={loginLabel}
        navigationItems={isJournalDetailRoute
          ? journalNavigation?.pathname === pathname ? journalNavigation.items : null
          : navigationItems}
        journalMenu={isJournalDetailRoute}
        onNavigate={navigateTo}
        onOpenChange={setMobileMenuOpen}
        submitHref={submitHref}
        submitLabel={submitLabel}
      />
      <div
        aria-hidden={!searchOpen}
        className={`${sharedStyles.searchPanel} ${searchOpen ? sharedStyles.searchPanelOpen : ""}`}
        inert={!searchOpen}
      >
        <div className={sharedStyles.searchPanelInner}>
          <Form action="/search" className={sharedStyles.searchForm} method="get" onSubmit={handleSearchSubmit}>
            <InputField
              aria-label={searchPlaceholder}
              className={sharedStyles.searchInput}
              controlClassName={sharedStyles.searchInputControl}
              inputSize="sm"
              name="q"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              value={query}
            />
            <IconButton
              aria-label="Submit search"
              className={sharedStyles.searchSubmit}
              size="md"
              type="submit"
            />
            <SecondaryButton
              className={sharedStyles.advanceButton}
              leftIcon={<Image src={AdvancedSearchIcon} width={20} height={20} alt="" />}
              onClick={() => navigateTo(advanceSearchHref)}
              rightIcon={null}
              size="md"
            >
              {advanceSearchLabel}
            </SecondaryButton>
            <button
              aria-label="Close search"
              className={sharedStyles.closeSearch}
              onClick={() => setSearchOpen(false)}
              type="button"
            >
              <Image src={CloseIcon} width={13} height={13} alt="" aria-hidden="true" />
            </button>
          </Form>
        </div>
      </div>
    </header>
  );
}
