"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, Suspense, useEffect, useRef, useState } from "react";
import { SecondaryButton } from "@/assets/buttons";
import { VerticalDivider } from "@/assets/dividers";
import LoginIcon from "@/assets/icons/navbar-icon/login-icon.svg";
import UserIcon from "@/assets/icons/button-icon/user.svg";
import selectStyles from "@/assets/inputs/select/design-select.module.css";
import MobileSearchIcon from "@/assets/icons/journal-icon/search_icon.svg";
import InactiveSearchIcon from "@/assets/icons/navbar-icon/search.svg";
import ActiveSearchIcon from "@/assets/icons/navbar-icon/search-active.svg";
import SideMenuIcon from "@/assets/icons/navbar-icon/sidemenu.svg";
import ReseaproLogo from "@/assets/branding/navbar/RJ-LOGO.svg";
import ReseaproLogoMark from "@/assets/branding/navbar/logo-mark.svg";
import { useJournalNavigation } from "../JournalNavigationContext";
import { buildJournalNavigationItems } from "../journal-navigation-config";
import JournalSearchForm from "../JournalSearchForm";
import MobileMenuDrawer from "./MobileMenuDrawer";
import NavEntry from "./NavEntry";
import SubmitManuscriptButton from "./SubmitManuscriptButton";
import styles from "./navbar.module.css";
import type { NavbarProps } from "./types";

export const defaultNavigationItems: NonNullable<NavbarProps["navigationItems"]> = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  {
    id: "journals",
    label: "Journals",
    href: "/journals",
  },
  { id: "blogs", label: "Blogs" },
];

const scrollDirectionThreshold = 8;

export default function Navbar({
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
  const journalIdMatch = pathname?.match(/^\/journals\/([^/]+)/);
  const journalId = journalIdMatch ? decodeURIComponent(journalIdMatch[1]) : undefined;
  const isJournalDetailRoute = Boolean(journalId);
  const activeJournalNavigation = journalNavigation?.pathname === pathname ? journalNavigation : null;
  const effectiveNavigationItems = journalId
    ? activeJournalNavigation?.items ?? buildJournalNavigationItems(journalId)
    : navigationItems;
  const visibleNavigationItems = isJournalDetailRoute
    ? effectiveNavigationItems.filter((item) => item.id !== "journal-home")
    : effectiveNavigationItems;
  const journalHomeHref = pathname?.match(/^\/journals\/[^/]+/)?.[0] ?? "/journals";
  const navbarRef = useRef<HTMLElement | null>(null);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);
  const searchPanelRef = useRef<HTMLDivElement | null>(null);
  const desktopSearchToggleRef = useRef<HTMLButtonElement | null>(null);
  const mobileSearchToggleRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navbarHidden, setNavbarHidden] = useState(false);
  const [failedJournalLogoSource, setFailedJournalLogoSource] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<{ pathname: string | null; id: string | null }>({ pathname: null, id: null });
  const openDropdownId = openDropdown.pathname === pathname ? openDropdown.id : null;
  const lastScrollYRef = useRef(0);
  const journalLogoSource = activeJournalNavigation?.logoImage;
  const journalLogoFailed = Boolean(journalLogoSource && failedJournalLogoSource === journalLogoSource);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent | TouchEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (!navbarRef.current?.contains(target)) {
        setOpenDropdown((current) => ({ ...current, id: null }));
        setSearchOpen(false);
        setProfileMenuOpen(false);
        return;
      }
      if (!profileMenuRef.current?.contains(target)) {
        setProfileMenuOpen(false);
      }
      if (
        !searchPanelRef.current?.contains(target)
        && !desktopSearchToggleRef.current?.contains(target)
        && !mobileSearchToggleRef.current?.contains(target)
      ) {
        setSearchOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      setNavbarHidden(false);
      lastScrollYRef.current = window.scrollY;
      return;
    }

    lastScrollYRef.current = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollYRef.current;

      if (currentScrollY <= scrollDirectionThreshold) {
        setNavbarHidden(false);
      } else if (Math.abs(scrollDelta) >= scrollDirectionThreshold) {
        setNavbarHidden(scrollDelta > 0);
      }

      lastScrollYRef.current = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen, pathname]);

  function navigateTo(href?: string) {
    if (href) window.location.assign(href);
  }

  return (
    <header
      className={`${styles.navbar} ${styles.desktopNavbar} ${isJournalDetailRoute ? styles.journalDetailNavbar : ""} ${navbarHidden ? styles.navbarHidden : ""}`}
      ref={navbarRef}
    >
      <div className={styles.mainRow}>
        <div className={styles.mainInner}>
          <div className={`${styles.brandAndNav} ${isJournalDetailRoute ? styles.journalDetailBrandAndNav : ""}`}>
            {isJournalDetailRoute ? (
              <Link className={styles.journalLogoLink} href={journalHomeHref} aria-label="Journal home">
                {journalLogoSource && !journalLogoFailed ? (
                  <Image
                    className={styles.journalLogoImage}
                    src={journalLogoSource}
                    width={36}
                    height={36}
                    alt=""
                    onError={() => setFailedJournalLogoSource(journalLogoSource)}
                  />
                ) : (
                  <span className={styles.journalLogoFallback} aria-hidden="true">
                    <Image src={ReseaproLogoMark} width={18} height={26} alt="" />
                  </span>
                )}
              </Link>
            ) : null}
            {isJournalDetailRoute ? null : (
              <Link className={styles.logo} href="/" aria-label="Reseapro Journals home">
                <Image className={styles.logoImage} src={ReseaproLogo} width={190} height={36} alt="" priority />
              </Link>
            )}
            <nav className={styles.navigation} aria-label="Main navigation">
              <div className={styles.navItems}>
                {visibleNavigationItems.map((item, index) => {
                  const dropdownId = item.id ?? `${item.label}-${index}`;
                  return (
                    <Fragment key={dropdownId}>
                      <span className={styles.navItemSlot}>
                        <NavEntry
                          activePathname={pathname}
                          isOpen={openDropdownId === dropdownId}
                          groupName="desktop-navbar-dropdown"
                          item={item}
                          onDropdownToggle={(isOpen) => setOpenDropdown({ pathname, id: isOpen ? dropdownId : null })}
                          onLinkClick={() => setOpenDropdown({ pathname, id: null })}
                        />
                      </span>
                      {isJournalDetailRoute ? null : <VerticalDivider className={styles.navDivider} />}
                    </Fragment>
                  );
                })}
                {isJournalDetailRoute ? null : (
                  <span className={styles.searchSlot}>
                    <button
                      aria-expanded={searchOpen}
                      className={`${styles.searchToggle} ${searchOpen ? styles.searchActive : ""}`}
                      onClick={() => setSearchOpen((open) => !open)}
                      ref={desktopSearchToggleRef}
                      type="button"
                    >
                      <span>Search</span>
                      <Image src={searchOpen ? ActiveSearchIcon : InactiveSearchIcon} width={16} height={16} alt="" aria-hidden="true" />
                    </button>
                  </span>
                )}
              </div>
            </nav>
          </div>
          <div className={styles.mobileActions}>
            {isJournalDetailRoute ? null : (
              <button
                aria-label="Search"
                className={styles.mobileSearchButton}
                onClick={() => setSearchOpen((open) => !open)}
                ref={mobileSearchToggleRef}
                type="button"
              >
                <Image src={MobileSearchIcon} width={24} height={24} alt="" aria-hidden="true" />
              </button>
            )}
            <button
              aria-controls="mobile-navigation-dialog"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className={styles.mobileMenuButton}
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
          <div className={styles.actions}>
            {isJournalDetailRoute ? null : isAuthenticated ? (
              <div className={styles.profileMenu} ref={profileMenuRef}>
                <button
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="menu"
                  aria-label="Open account menu"
                  className={styles.profileButton}
                  onClick={() => setProfileMenuOpen((open) => !open)}
                  type="button"
                >
                  <Image src={UserIcon} width={20} height={20} alt="" aria-hidden="true" />
                </button>
                {profileMenuOpen && (
                  <div className={`${styles.profileDropdown} ${selectStyles.menu} ${selectStyles.menuContent}`} role="menu">
                    <button
                      className={selectStyles.option}
                      onClick={() => {
                        setProfileMenuOpen(false);
                        void onLogout?.();
                      }}
                      role="menuitem"
                      type="button"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <SecondaryButton
                className={styles.loginButton}
                leftIcon={<Image src={LoginIcon} width={20} height={20} alt="" />}
                onClick={() => navigateTo(loginHref)}
                size="md"
              >
                {loginLabel}
              </SecondaryButton>
            )}
            <SubmitManuscriptButton onClick={() => navigateTo(submitHref)} label={submitLabel} />
          </div>
        </div>
      </div>
      <MobileMenuDrawer
        advanceSearchHref={advanceSearchHref}
        advanceSearchLabel={advanceSearchLabel}
        isOpen={mobileMenuOpen}
        loginHref={loginHref}
        loginLabel={loginLabel}
        navigationItems={effectiveNavigationItems}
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
        className={`${styles.searchPanel} ${searchOpen ? styles.searchPanelOpen : ""}`}
        inert={!searchOpen}
        ref={searchPanelRef}
      >
        <div className={styles.searchPanelInner}>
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
