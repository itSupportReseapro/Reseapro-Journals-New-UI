"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PrimaryButton, SecondaryButton } from "@/assets/buttons";
import ReseaproLogo from "@/assets/branding/navbar/RJ-LOGO.svg";
import SubmitArrowIcon from "@/assets/icons/navbar-icon/arrow-up-right.svg";
import CloseIcon from "@/assets/icons/navbar-icon/cross-icon.svg";
import LoginIcon from "@/assets/icons/navbar-icon/login-icon.svg";
import NavEntry from "./NavEntry";
import styles from "./navbar.module.css";
import type { NavbarItem } from "./types";

type MobileMenuDrawerProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  navigationItems: NavbarItem[] | null;
  journalMenu?: boolean;
  loginLabel: string;
  loginHref?: string;
  submitLabel: string;
  submitHref?: string;
  advanceSearchLabel: string;
  advanceSearchHref?: string;
  onNavigate: (href?: string) => void;
  isAuthenticated?: boolean;
  onLogout?: () => void | Promise<void>;
};

export default function MobileMenuDrawer({
  isOpen,
  onOpenChange,
  navigationItems,
  journalMenu = false,
  loginLabel,
  loginHref,
  submitLabel,
  submitHref,
  onNavigate,
  isAuthenticated = false,
  onLogout,
}: MobileMenuDrawerProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [activeHash, setActiveHash] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    function updateActiveHash() {
      setActiveHash(window.location.hash);
    }

    updateActiveHash();
    window.addEventListener("hashchange", updateActiveHash);
    return () => window.removeEventListener("hashchange", updateActiveHash);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const previousRootOverflowY = document.documentElement.style.overflowY;
    const previousActiveElement = document.activeElement;
    document.documentElement.style.overflowY = "hidden";
    closeButtonRef.current?.focus();
    const mobileViewport = window.matchMedia("(max-width: 1092px)");

    function handleViewportChange() {
      if (!mobileViewport.matches) onOpenChange(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onOpenChange(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    mobileViewport.addEventListener("change", handleViewportChange);
    handleViewportChange();

    return () => {
      document.documentElement.style.overflowY = previousRootOverflowY;
      document.removeEventListener("keydown", handleKeyDown);
      mobileViewport.removeEventListener("change", handleViewportChange);
      if (previousActiveElement instanceof HTMLElement && previousActiveElement.isConnected) {
        previousActiveElement.focus();
      }
    };
  }, [isOpen, onOpenChange]);

  function closeMenu() {
    setOpenDropdownId(null);
    onOpenChange(false);
  }

  return (
    <div
      aria-hidden={!isOpen}
      className={`${styles.mobileMenuLayer} ${isOpen ? styles.mobileMenuLayerOpen : ""}`}
      inert={!isOpen}
    >
      <button
        aria-hidden="true"
        aria-label="Close menu"
        className={styles.mobileMenuBackdrop}
        onClick={closeMenu}
        tabIndex={-1}
        type="button"
      />
      <div
        aria-label="Mobile navigation menu"
        aria-modal={isOpen || undefined}
        className={styles.mobileMenu}
        id="mobile-navigation-dialog"
        ref={dialogRef}
        role="dialog"
      >
        <div className={styles.mobileMenuHeader}>
          {journalMenu ? (
            <span className={styles.mobileMenuTitle}>Journal Menu</span>
          ) : (
            <Link aria-label="Reseapro Journals home" className={styles.logo} href="/">
              <Image
                alt=""
                className={styles.logoImage}
                height={36}
                src={ReseaproLogo}
                width={190}
              />
            </Link>
          )}
          <button
            aria-label="Close menu"
            className={`${styles.mobileMenuButton} ${styles.mobileMenuClose}`}
            onClick={closeMenu}
            ref={closeButtonRef}
            type="button"
          >
            <Image src={CloseIcon} width={16} height={16} alt="" aria-hidden="true" />
          </button>
        </div>
        <div className={styles.mobileMenuContent}>
          <nav aria-label={journalMenu ? "Journal navigation" : "Mobile navigation"} className={styles.mobileNavigation}>
            {navigationItems ? navigationItems.map((item, index) => {
              const dropdownId = item.id ?? `${item.label}-${index}`;

              return (
                <NavEntry
                  isOpen={openDropdownId === dropdownId}
                  groupName="mobile-navbar-dropdown"
                  item={item}
                  key={item.id ?? `${item.label}-${index}`}
                  activeHash={activeHash}
                  activePathname={pathname}
                  onDropdownToggle={(isDropdownOpen) => {
                    setOpenDropdownId(isDropdownOpen ? dropdownId : null);
                  }}
                  onLinkClick={closeMenu}
                />
              );
            }) : <p role="status">Journal navigation is unavailable.</p>}
          </nav>
          <div className={styles.mobileMenuActions}>
          {isAuthenticated ? (
            <SecondaryButton
              className={styles.loginButton}
              leftIcon={null}
              onClick={() => {
                closeMenu();
                void onLogout?.();
              }}
              size="md"
            >
              Logout
            </SecondaryButton>
          ) : (
            <SecondaryButton
              className={styles.loginButton}
              leftIcon={<Image src={LoginIcon} width={20} height={20} alt="" />}
              onClick={() => onNavigate(loginHref)}
              size="md"
            >
              {loginLabel}
            </SecondaryButton>
          )}
          <PrimaryButton
            className={styles.submitButton}
            leftIcon={null}
            onClick={() => onNavigate(submitHref)}
            rightIcon={<Image src={SubmitArrowIcon} width={20} height={20} alt="" />}
            size="md"
          >
            {submitLabel}
          </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
