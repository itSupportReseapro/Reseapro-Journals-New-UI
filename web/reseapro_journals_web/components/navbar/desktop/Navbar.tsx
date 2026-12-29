"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, Suspense, useEffect, useRef, useState } from "react";
import { SecondaryButton } from "@/assets/buttons";
import { VerticalDivider } from "@/assets/dividers";
import LoginIcon from "@/assets/icons/navbar-icon/login-icon.svg";
import UserIcon from "@/assets/icons/button-icon/user.svg";
import InactiveSearchIcon from "@/assets/icons/navbar-icon/search.svg";
import ActiveSearchIcon from "@/assets/icons/navbar-icon/search-active.svg";
import ReseaproLogo from "@/assets/branding/navbar/RJ-LOGO.svg";
import JournalSearchForm from "../JournalSearchForm";
import NavEntry from "./NavEntry";
import SubmitManuscriptButton from "./SubmitManuscriptButton";
import styles from "./navbar.module.css";
import type { NavbarProps } from "./types";

export const defaultNavigationItems: NonNullable<NavbarProps["navigationItems"]> = [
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

export default function Navbar({
  navigationItems = defaultNavigationItems,
  loginLabel = "Login / Register",
  loginHref = "/login",
  submitLabel = "Submit Manuscript",
  submitHref,
  advanceSearchLabel = "Advance Search",
  searchPlaceholder = "Search by journal name, subject, or keyword...",
  onSearch,
  supportsJournalFilters = true,
  isAuthenticated = false,
  onLogout,
}: NavbarProps) {
  const pathname = usePathname();
  const isJournalDetailRoute = Boolean(pathname && /^\/journals\/[^/]+(?:\/.*)?\/?$/.test(pathname));
  const navbarRef = useRef<HTMLElement | null>(null);
  const searchPanelRef = useRef<HTMLDivElement | null>(null);
  const searchToggleRef = useRef<HTMLButtonElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<{ pathname: string | null; id: string | null }>({ pathname: null, id: null });
  const openDropdownId = openDropdown.pathname === pathname ? openDropdown.id : null;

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
      if (!searchPanelRef.current?.contains(target) && !searchToggleRef.current?.contains(target)) {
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

  function navigateTo(href?: string) {
    if (href) window.location.assign(href);
  }

  if (isJournalDetailRoute) return null;

  return (
    <header className={`${styles.navbar} ${styles.desktopNavbar}`} ref={navbarRef}>
      <div className={styles.mainRow}>
        <div className={styles.mainInner}>
          <div className={styles.brandAndNav}>
            <Link className={styles.logo} href="/" aria-label="Reseapro Journals home">
              <Image className={styles.logoImage} src={ReseaproLogo} width={190} height={36} alt="" priority />
            </Link>
            <nav className={styles.navigation} aria-label="Main navigation">
              <div className={styles.navItems}>
                {navigationItems.map((item, index) => {
                  const dropdownId = item.id ?? `${item.label}-${index}`;
                  return (
                    <Fragment key={dropdownId}>
                      <span className={styles.navItemSlot}>
                        <NavEntry
                          isOpen={openDropdownId === dropdownId}
                          groupName="desktop-navbar-dropdown"
                          item={item}
                          onDropdownToggle={(isOpen) => setOpenDropdown({ pathname, id: isOpen ? dropdownId : null })}
                          onLinkClick={() => setOpenDropdown({ pathname, id: null })}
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
                    ref={searchToggleRef}
                    type="button"
                  >
                    <span>Search</span>
                    <Image src={searchOpen ? ActiveSearchIcon : InactiveSearchIcon} width={16} height={16} alt="" aria-hidden="true" />
                  </button>
                </span>
              </div>
            </nav>
          </div>
          <div className={styles.actions}>
            {isAuthenticated ? (
              <div className={styles.profileMenu}>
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
                  <div className={styles.profileDropdown} role="menu">
                    <button
                      className={styles.profileLogoutButton}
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
