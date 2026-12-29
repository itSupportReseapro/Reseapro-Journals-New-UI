"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import SideMenuIcon from "@/assets/icons/navbar-icon/sidemenu.svg";
import MobileSearchIcon from "@/assets/icons/journal-icon/search_icon.svg";
import ReseaproLogo from "@/assets/branding/navbar/RJ-LOGO.svg";
import MobileMenuDrawer from "../desktop/MobileMenuDrawer";
import { useJournalNavigation } from "../JournalNavigationContext";
import { defaultNavigationItems } from "../desktop/Navbar";
import JournalSearchForm from "../JournalSearchForm";
import sharedStyles from "../desktop/navbar.module.css";
import styles from "./mobile-navbar.module.css";
import type { NavbarProps } from "../desktop/types";

export default function MobileNavbar({
  navigationItems = defaultNavigationItems,
  loginLabel = "Login / Register",
  loginHref = "/login",
  submitLabel = "Submit Manuscript",
  submitHref,
  advanceSearchLabel = "Advance Search",
  advanceSearchHref,
  searchPlaceholder = "Search by journal name, subject, or keyword...",
  onSearch,
  supportsJournalFilters = true,
  isAuthenticated = false,
  onLogout,
}: NavbarProps) {
  const pathname = usePathname();
  const journalNavigation = useJournalNavigation();
  const navbarRef = useRef<HTMLElement | null>(null);
  const searchPanelRef = useRef<HTMLDivElement | null>(null);
  const searchToggleRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isJournalDetailRoute = Boolean(pathname && /^\/journals\/[^/]+(?:\/.*)?\/?$/.test(pathname));
  const journalHomeHref = pathname?.match(/^\/journals\/[^/]+/)?.[0] ?? "/journals";

  useEffect(() => {
    if (!searchOpen) return undefined;

    function closeSearchOnOutsideClick(event: PointerEvent) {
      const target = event.target;
      if (
        target instanceof Node
        && !searchPanelRef.current?.contains(target)
        && !searchToggleRef.current?.contains(target)
      ) {
        setSearchOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeSearchOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeSearchOnOutsideClick);
  }, [searchOpen]);

  function navigateTo(href?: string) {
    if (href) window.location.assign(href);
  }

  return (
    <header className={`${sharedStyles.navbar} ${styles.mobileNavbar}`} ref={navbarRef}>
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
                ref={searchToggleRef}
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
        isAuthenticated={isAuthenticated}
        onLogout={onLogout}
        submitHref={submitHref}
        submitLabel={submitLabel}
      />
      <div
        aria-hidden={!searchOpen}
        className={`${sharedStyles.searchPanel} ${searchOpen ? sharedStyles.searchPanelOpen : ""}`}
        inert={!searchOpen}
        ref={searchPanelRef}
      >
        <div className={sharedStyles.searchPanelInner}>
          <Suspense fallback={null}>
            <JournalSearchForm
              advanceSearchLabel={advanceSearchLabel}
              onClose={() => setSearchOpen(false)}
              onSearch={onSearch}
              searchPlaceholder={searchPlaceholder}
              supportsJournalFilters={supportsJournalFilters}
            />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
